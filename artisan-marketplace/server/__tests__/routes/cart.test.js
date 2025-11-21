import request from 'supertest';
import express from 'express';
import cartRouter from '../../routes/cart.js';
import * as database from '../../config/database.js';

// Mock the database module
jest.mock('../../config/database.js');

const app = express();
app.use(express.json());
app.use('/cart', cartRouter);

describe('Cart Routes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /cart/add', () => {
    it('should add a new item to cart', async () => {
      const mockData = { userId: 1, productId: 1, quantity: 2 };
      
      database.query
        .mockResolvedValueOnce({ rows: [] }) // No existing item
        .mockResolvedValueOnce({ rows: [{ id: 1 }] }); // Insert successful

      const response = await request(app)
        .post('/cart/add')
        .send(mockData)
        .expect(200);

      expect(response.body.message).toBe('Item added to cart successfully');
      expect(database.query).toHaveBeenCalledTimes(2);
    });

    it('should update quantity if item already exists in cart', async () => {
      const mockData = { userId: 1, productId: 1, quantity: 2 };
      
      database.query
        .mockResolvedValueOnce({ rows: [{ id: 1, quantity: 3 }] }) // Existing item
        .mockResolvedValueOnce({ rows: [{ id: 1 }] }); // Update successful

      const response = await request(app)
        .post('/cart/add')
        .send(mockData)
        .expect(200);

      expect(response.body.message).toBe('Item added to cart successfully');
      expect(database.query).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE cart'),
        [2, 1]
      );
    });

    it('should return 400 if required fields are missing', async () => {
      const response = await request(app)
        .post('/cart/add')
        .send({ userId: 1 })
        .expect(400);

      expect(response.body.error).toBe('All fields are required');
      expect(database.query).not.toHaveBeenCalled();
    });

    it('should return 500 if database error occurs', async () => {
      database.query.mockRejectedValueOnce(new Error('Database error'));

      const response = await request(app)
        .post('/cart/add')
        .send({ userId: 1, productId: 1, quantity: 2 })
        .expect(500);

      expect(response.body.error).toBe('Failed to add item to cart');
    });
  });

  describe('DELETE /cart/remove', () => {
    it('should remove item from cart', async () => {
      const mockData = { userId: 1, productId: 1 };
      
      database.query.mockResolvedValueOnce({ rows: [] });

      const response = await request(app)
        .delete('/cart/remove')
        .send(mockData)
        .expect(200);

      expect(response.body.message).toBe('Item removed from cart successfully');
      expect(database.query).toHaveBeenCalledWith(
        expect.stringContaining('DELETE FROM cart'),
        [1, 1]
      );
    });

    it('should return 400 if required fields are missing', async () => {
      const response = await request(app)
        .delete('/cart/remove')
        .send({ userId: 1 })
        .expect(400);

      expect(response.body.error).toBe('All fields are required');
    });

    it('should return 500 if database error occurs', async () => {
      database.query.mockRejectedValueOnce(new Error('Database error'));

      const response = await request(app)
        .delete('/cart/remove')
        .send({ userId: 1, productId: 1 })
        .expect(500);

      expect(response.body.error).toBe('Failed to remove item from cart');
    });
  });

  describe('GET /cart/:userId', () => {
    it('should fetch cart items for a user', async () => {
      const mockCartItems = [
        { id: 1, quantity: 2, product_id: 1, name: 'Product 1', price: 29.99, image: 'image.jpg' },
        { id: 2, quantity: 1, product_id: 2, name: 'Product 2', price: 49.99, image: 'image2.jpg' }
      ];

      database.query.mockResolvedValueOnce({ rows: mockCartItems });

      const response = await request(app)
        .get('/cart/1')
        .expect(200);

      expect(response.body).toEqual(mockCartItems);
      expect(database.query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT c.id'),
        [expect.any(String)]
      );
    });

    it('should return empty array if cart is empty', async () => {
      database.query.mockResolvedValueOnce({ rows: [] });

      const response = await request(app)
        .get('/cart/1')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should return 500 if database error occurs', async () => {
      database.query.mockRejectedValueOnce(new Error('Database error'));

      const response = await request(app)
        .get('/cart/1')
        .expect(500);

      expect(response.body.error).toBe('Failed to fetch cart items');
    });
  });

  describe('POST /cart/checkout', () => {
    it('should successfully checkout and create order', async () => {
      const mockData = {
        userId: 1,
        shippingAddress: '123 Main St',
        paymentDetails: { cardNumber: '****1234' }
      };

      const mockCartItems = [
        { quantity: 2, product_id: 1, price: 29.99 },
        { quantity: 1, product_id: 2, price: 49.99 }
      ];

      database.query
        .mockResolvedValueOnce({ rows: mockCartItems }) // Fetch cart items
        .mockResolvedValueOnce({ rows: [{ id: 100 }] }) // Create order
        .mockResolvedValueOnce({ rows: [] }) // Insert order items
        .mockResolvedValueOnce({ rows: [] }) // Insert order items
        .mockResolvedValueOnce({ rows: [] }); // Clear cart

      const response = await request(app)
        .post('/cart/checkout')
        .send(mockData)
        .expect(201);

      expect(response.body.message).toBe('Order placed successfully');
      expect(response.body.orderId).toBe(100);
      expect(database.query).toHaveBeenCalledTimes(5);
    });

    it('should return 400 if cart is empty', async () => {
      const mockData = {
        userId: 1,
        shippingAddress: '123 Main St',
        paymentDetails: { cardNumber: '****1234' }
      };

      database.query.mockResolvedValueOnce({ rows: [] });

      const response = await request(app)
        .post('/cart/checkout')
        .send(mockData)
        .expect(400);

      expect(response.body.error).toBe('Cart is empty');
    });

    it('should return 400 if required fields are missing', async () => {
      const response = await request(app)
        .post('/cart/checkout')
        .send({ userId: 1 })
        .expect(400);

      expect(response.body.error).toBe('All fields are required');
    });

    it('should calculate correct totals with free shipping', async () => {
      const mockData = {
        userId: 1,
        shippingAddress: '123 Main St',
        paymentDetails: { cardNumber: '****1234' }
      };

      const mockCartItems = [
        { quantity: 4, product_id: 1, price: 25.00 } // $100 total
      ];

      database.query
        .mockResolvedValueOnce({ rows: mockCartItems })
        .mockResolvedValueOnce({ rows: [{ id: 100 }] })
        .mockResolvedValueOnce({ rows: [] })
        .mockResolvedValueOnce({ rows: [] });

      const response = await request(app)
        .post('/cart/checkout')
        .send(mockData)
        .expect(201);

      // Verify the order was created with correct total
      const orderInsertCall = database.query.mock.calls[1];
      const total = orderInsertCall[1][2];
      
      // $100 subtotal + $8 tax (8%) + $0 shipping (over $75) = $108
      expect(total).toBe(108);
    });

    it('should calculate correct totals with shipping fee', async () => {
      const mockData = {
        userId: 1,
        shippingAddress: '123 Main St',
        paymentDetails: { cardNumber: '****1234' }
      };

      const mockCartItems = [
        { quantity: 1, product_id: 1, price: 50.00 } // $50 total
      ];

      database.query
        .mockResolvedValueOnce({ rows: mockCartItems })
        .mockResolvedValueOnce({ rows: [{ id: 100 }] })
        .mockResolvedValueOnce({ rows: [] })
        .mockResolvedValueOnce({ rows: [] });

      const response = await request(app)
        .post('/cart/checkout')
        .send(mockData)
        .expect(201);

      const orderInsertCall = database.query.mock.calls[1];
      const total = orderInsertCall[1][2];
      
      // $50 subtotal + $4 tax (8%) + $9.99 shipping = $63.99
      expect(total).toBe(63.99);
    });

    it('should return 500 if database error occurs', async () => {
      database.query.mockRejectedValueOnce(new Error('Database error'));

      const response = await request(app)
        .post('/cart/checkout')
        .send({
          userId: 1,
          shippingAddress: '123 Main St',
          paymentDetails: { cardNumber: '****1234' }
        })
        .expect(500);

      expect(response.body.error).toBe('Failed to complete checkout');
    });
  });
});