import express from 'express';
import { query } from '../config/database.js';

const router = express.Router();

// Add item to cart
router.post('/add', async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || !quantity) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check if the product already exists in the cart
    const existingItem = await query(
      'SELECT id, quantity FROM cart WHERE user_id = $1 AND product_id = $2',
      [userId, productId]
    );

    if (existingItem.rows.length > 0) {
      // Update quantity if the product already exists
      await query(
        'UPDATE cart SET quantity = quantity + $1 WHERE id = $2',
        [quantity, existingItem.rows[0].id]
      );
    } else {
      // Add new product to the cart
      await query(
        'INSERT INTO cart (user_id, product_id, quantity, created_at) VALUES ($1, $2, $3, NOW())',
        [userId, productId, quantity]
      );
    }

    res.status(200).json({ message: 'Item added to cart successfully' });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
});

// Remove item from cart
router.delete('/remove', async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    await query('DELETE FROM cart WHERE user_id = $1 AND product_id = $2', [userId, productId]);

    res.status(200).json({ message: 'Item removed from cart successfully' });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
});

// Get cart items
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const cartItems = await query(
      `SELECT c.id, c.quantity, p.id AS product_id, p.name, p.price, p.image 
       FROM cart c 
       JOIN products p ON c.product_id = p.id 
       WHERE c.user_id = $1`,
      [userId]
    );

    res.status(200).json(cartItems.rows);
  } catch (error) {
    console.error('Fetch cart error:', error);
    res.status(500).json({ error: 'Failed to fetch cart items' });
  }
});

// Checkout and place order
router.post('/checkout', async (req, res) => {
  try {
    const { userId, shippingAddress, paymentDetails } = req.body;

    if (!userId || !shippingAddress || !paymentDetails) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Fetch cart items
    const cartItems = await query(
      `SELECT c.quantity, p.id AS product_id, p.price 
       FROM cart c 
       JOIN products p ON c.product_id = p.id 
       WHERE c.user_id = $1`,
      [userId]
    );

    if (cartItems.rows.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Calculate totals
    let subtotal = 0;
    cartItems.rows.forEach(item => {
      subtotal += item.quantity * item.price;
    });

    const tax = subtotal * 0.08; // 8% tax
    const shipping = subtotal > 75 ? 0 : 9.99; // Free shipping for orders over $75
    const total = subtotal + tax + shipping;

    // Create order
    const orderResult = await query(
      'INSERT INTO orders (user_id, shipping_address, total, created_at) VALUES ($1, $2, $3, NOW()) RETURNING id',
      [userId, shippingAddress, total]
    );

    const orderId = orderResult.rows[0].id;

    // Add items to order_items table
    for (const item of cartItems.rows) {
      await query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
        [orderId, item.product_id, item.quantity, item.price]
      );
    }

    // Clear the user's cart
    await query('DELETE FROM cart WHERE user_id = $1', [userId]);

    res.status(201).json({ message: 'Order placed successfully', orderId });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ error: 'Failed to complete checkout' });
  }
});

export default router;