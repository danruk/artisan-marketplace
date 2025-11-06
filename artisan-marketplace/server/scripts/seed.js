import bcrypt from 'bcryptjs';
import { connectDB, query } from '../config/database.js';

const seed = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    await connectDB();
    
    // Hash password for demo users
    const hashedPassword = await bcrypt.hash('password', 12);
    
    // Insert demo users
    const demoUsers = [
      {
        name: 'Demo Buyer',
        email: 'buyer@demo.com',
        password_hash: hashedPassword,
        role: 'buyer',
        bio: 'I love discovering unique handmade products!'
      },
      {
        name: 'Demo Seller',
        email: 'seller@demo.com',
        password_hash: hashedPassword,
        role: 'seller',
        bio: 'Creating beautiful handmade crafts for over 5 years.'
      },
      {
        name: 'Demo Admin',
        email: 'admin@demo.com',
        password_hash: hashedPassword,
        role: 'admin',
        bio: 'Platform administrator'
      }
    ];
    
    for (const user of demoUsers) {
      // Delete existing demo user if it exists, then insert fresh
      // This ensures the password is always correct (useful for quick client demo purposes)
      await query(
        `DELETE FROM users WHERE email = $1`,
        [user.email]
      );
      
      // Insert the demo user with correct password
      await query(
        `INSERT INTO users (name, email, password_hash, role, bio, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5, NOW(), NOW())`,
        [user.name, user.email, user.password_hash, user.role, user.bio]
      );
    }
    
    // Insert demo products (matching mockData.ts)
    // Note: We need to ensure products get IDs 1, 2, 3, 4 to match frontend
    // Check if our specific products already exist by name
    // Follow same process to add products to the database as we do in the frontend (for now it's fine)
    const productNames = [
      'Handcrafted Ceramic Bowl Set',
      'Sterling Silver Ring Collection',
      'Hand-Woven Cotton Throw',
      'Artisan Workshop Tools Set'
    ];
    
    const existingProducts = await query(
      `SELECT id, name FROM products WHERE name = ANY($1::text[])`,
      [productNames]
    );
    
    const demoProducts = [
      {
        name: 'Handcrafted Ceramic Bowl Set',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1629218091978-f70a20a43aab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHBvdHRlcnklMjBjZXJhbWljJTIwY3JhZnRzfGVufDF8fHx8MTc1OTcxMzIyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        inventory: 12
      },
      {
        name: 'Sterling Silver Ring Collection',
        price: 156.00,
        image: 'https://images.unsplash.com/photo-1756792339125-51edbdb03c74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxoYW5kbWFkZSUyMGpld2VscnklMjBhcnRpc2FuJTIwY3JhZnRzfGVufDF8fHx8MTc1OTcxMzIyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        inventory: 8
      },
      {
        name: 'Hand-Woven Cotton Throw',
        price: 124.50,
        image: 'https://images.unsplash.com/photo-1755991699077-91534a9828cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGhhbmRtYWRlJTIwZmFicmljfGVufDF8fHx8MTc1OTcxMzIyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        inventory: 6
      },
      {
        name: 'Artisan Workshop Tools Set',
        price: 245.00,
        image: 'https://images.unsplash.com/photo-1550291662-826ab58d4e8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxhcnRpc2FuJTIwY3JhZnRzJTIwd29ya3Nob3AlMjB0b29sc3xlbnwxfHx8fDE3NTk3MTMyMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        inventory: 15
      }
    ];
    
    const existingNames = existingProducts.rows.map(row => row.name);
    const missingProducts = productNames.filter(name => !existingNames.includes(name));
    
    // Check if products have correct IDs (1-4)
    const allProducts = await query('SELECT id, name FROM products ORDER BY id');
    const productMap = allProducts.rows.reduce((acc, row) => {
      acc[row.name] = row.id;
      return acc;
    }, {});
    
    // Check if we need to reorder - if products exist but IDs don't match
    const needsReorder = demoProducts.some((product, index) => {
      const currentId = productMap[product.name];
      return currentId && currentId !== index + 1;
    });
    
    if (missingProducts.length > 0 || needsReorder) {
      if (needsReorder) {
        console.log('🔄 Reordering products to match frontend IDs...');
        // Clear cart first (safer - will cascade delete)
        await query('DELETE FROM cart');
        await query('DELETE FROM products');
        await query('ALTER SEQUENCE products_id_seq RESTART WITH 1');
      } else {
        console.log('📦 Adding missing demo products...');
      }
      
      // Insert products in order to ensure IDs 1-4
      for (const product of demoProducts) {
        await query(
          `INSERT INTO products (name, price, image, inventory) 
           VALUES ($1, $2, $3, $4)`,
          [product.name, product.price, product.image, product.inventory]
        );
      }
      
      console.log('✅ Demo products added/updated successfully!');
    } else {
      console.log('📦 Products already exist with correct IDs, skipping...');
    }
    
    console.log('✅ Database seeding completed successfully!');
    console.log('📧 Demo credentials:');
    console.log('   Buyer: buyer@demo.com / password');
    console.log('   Seller: seller@demo.com / password');
    console.log('   Admin: admin@demo.com / password');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seed();
