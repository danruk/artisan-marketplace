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
      await query(
        `INSERT INTO users (name, email, password_hash, role, bio, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5, NOW(), NOW()) 
         ON CONFLICT (email) DO NOTHING`,
        [user.name, user.email, user.password_hash, user.role, user.bio]
      );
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
