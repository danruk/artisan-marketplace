# Artisan Marketplace Backend and Database related information

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup

#### Install PostgreSQL
- Download and install PostgreSQL version 18 from https://www.postgresql.org/download/ 
- Create a database named `artisan_marketplace`
- Note database credentials (host, port, username, password)

#### Environment Configuration
Create a `.env` file in the `root` directory (under artisan-marketplace/):

### 3. Database Migration
This will create all necessary tables in your database:
- `users` - User accounts (buyers, sellers, admins)
- `products` - Product catalog
- `cart` - Shopping cart items
- `orders` - Customer orders
- `order_items` - Individual items in each order

```bash
npm run db:migrate
```

### 4. Seed Demo Data (Recommended)
This will populate our database with:
- Demo users (buyer, seller, admin accounts)
- 4 demo products matching the frontend mock data

```bash
npm run db:seed
```

### 5. View Tables in pgAdmin

After running migrations, view tables in pgAdmin:

1. **Open pgAdmin** and connect to your PostgreSQL server
2. **Navigate to your database:**
   - Expand `Servers` → `PostgreSQL [version]` → `Databases` → `artisan_marketplace`
3. **View Tables:**
   - Expand `Schemas` → `public` → `Tables`
   - You should see:
     - `users` - User accounts
     - `products` - Product catalog
     - `cart` - Shopping cart items
     - `orders` - Customer orders
     - `order_items` - Order line items
4. **View Table Data:**
   - Right-click any table → `View/Edit Data` → `All Rows`
   - After seeding, you'll see demo users and products

5. **Verify Cart System:**
   - After adding items to cart (via the app), check the `cart` table
   - After checkout, check the `orders` and `order_items` tables

### 6. Start the Server

#### Development Mode (with auto-restart)
```bash
npm run server:dev
```

#### Production Mode
```bash
npm run server
```

## Database Tables

### Users Table
Stores user account information:
- `id` - Primary key (auto-increment)
- `name` - User's full name
- `email` - Unique email address
- `password_hash` - Hashed password
- `role` - User role (buyer, seller, admin)
- `profile_image` - Profile picture URL
- `bio` - User biography
- `created_at` - Account creation timestamp
- `updated_at` - Last update timestamp

### Products Table
Stores product catalog:
- `id` - Primary key (auto-increment)
- `name` - Product name
- `price` - Product price (NUMERIC)
- `image` - Product image URL
- `inventory` - Stock quantity

### Cart Table
Stores shopping cart items:
- `id` - Primary key (auto-increment)
- `user_id` - Foreign key to users table
- `product_id` - Foreign key to products table
- `quantity` - Item quantity
- `created_at` - When item was added
- **Unique constraint:** One cart entry per user-product combination

### Orders Table
Stores customer orders:
- `id` - Primary key (auto-increment)
- `user_id` - Foreign key to users table
- `shipping_address` - Delivery address
- `total` - Order total amount
- `created_at` - Order timestamp

### Order Items Table
Stores individual items in each order:
- `id` - Primary key (auto-increment)
- `order_id` - Foreign key to orders table
- `product_id` - Foreign key to products table
- `quantity` - Item quantity ordered
- `price` - Price at time of order (snapshot)

## API Endpoints

### Authentication Routes (`/api/auth`)

#### POST `/register`
Register a new user
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "buyer"
}
```

#### POST `/login`
Login user
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET `/profile`
Get current user profile (requires Bearer token)

### Cart Routes (`/api/cart`)

#### POST `/add`
Add item to cart
```json
{
  "userId": 1,
  "productId": 1,
  "quantity": 2
}
```

#### GET `/:userId`
Get all cart items for a user
```
GET /api/cart/1
```

#### DELETE `/remove`
Remove item from cart
```json
{
  "userId": 1,
  "productId": 1
}
```

#### POST `/checkout`
Complete checkout and create order
```json
{
  "userId": 1,
  "shippingAddress": "123 Main St\nCity, State 12345",
  "paymentDetails": {
    "cardNumber": "1234 5678 9012 3456",
    "expiry": "12/25",
    "cvv": "123",
    "nameOnCard": "John Doe"
  }
}
```

**Response:**
```json
{
  "message": "Order placed successfully",
  "orderId": 1
}
```

## Project Structure (for bacend)

```
server/
├── config/
│   └── database.js          # Database connection
├── middleware/
│   ├── auth.js             # Authentication middleware
│   └── validation.js       # Input validation
├── routes/
│   └── auth.js             # Authentication routes
├── scripts/
│   ├── migrate.js          # Database migration
│   ├── seed.js             # Database seeding
│   └── schema.sql          # Database schema (add tables created here)
└── index.js                # Main server file
```
