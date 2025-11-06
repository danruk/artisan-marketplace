# Database Setup Guide for Team Members

Set up the database locally and view tables in pgAdmin after pulling the latest code from main (whil working on your branch)
- This is strictly for development and team purposes only (just so it's easier to navigate pgadmin)
- We also have our google doc file for database table info and migration and etc...


## Step-by-Step Setup

### 1. Pull Latest Code
```bash
git pull origin main
npm install
```

### 2. Install PostgreSQL (if not already installed)

1. Download from: https://www.postgresql.org/download/
2. Install with default settings
3. **Remember the password you set during installation!**

### 3. Create Database

**Option A: Using pgAdmin (Recommended)**
1. Open **pgAdmin** (search for it in Start Menu)
2. Connect to your PostgreSQL server (you'll need the password from step 2)
3. Right-click on **Databases** → **Create** → **Database**
4. Name: `artisan_marketplace`
5. Click **Save**

**Option B: Using Command Line**
```bash
# Open psql (might need to add to PATH)
psql -U postgres

# In psql prompt:
CREATE DATABASE artisan_marketplace;
\q
```

### 4. Configure Environment Variables

Create a `.env` file in the **root directory** of the project:

(env credentials)

**Important:** Replace `your_postgres_password_here` with the password you set during PostgreSQL installation.

### 5. Run Database Migrations

This creates all the tables in your database:

```bash
npm run db:migrate
```

### 6. Seed Demo Data (Optional but recommended for testing purposes/future milestone)

This adds demo users and products to our database:

```bash
npm run db:seed
```

### 7. Verify Tables in pgAdmin

1. **Open pgAdmin** and connect to your PostgreSQL server

2. **Navigate to database (under artisan-marketplace):**
   - Expand: `Servers` → `PostgreSQL [version]` → `Databases` → `artisan_marketplace`

3. **View Tables:**
   - Expand: `Schemas` → `public` → `Tables`
   - You should see 5 tables:
     - `users`
     - `products`
     - `cart`
     - `orders`
     - `order_items`

4. **View Table Data:**
   - Right-click on any table → `View/Edit Data` → `All Rows`
   - After seeding, you should see:
     - **users table:** 3 demo users (buyer, seller, admin)
     - **products table:** 4 demo products

5. **View Table Structure:**
   - Right-click on any table → `Properties` → `Columns` tab
   - See all columns, data types, and constraints

## Database Tables Overview

### `users`
Stores user accounts (buyers, sellers, admins)
- **Columns:** id, name, email, password_hash, role, profile_image, bio, created_at, updated_at

### `products`
Stores product catalog
- **Columns:** id, name, price, image, inventory

### `cart`
Stores shopping cart items
- **Columns:** id, user_id, product_id, quantity, created_at
- **Foreign Keys:** user_id → users(id), product_id → products(id)

### `orders`
Stores customer orders
- **Columns:** id, user_id, shipping_address, total, created_at
- **Foreign Key:** user_id → users(id)

### `order_items`
Stores individual items in each order
- **Columns:** id, order_id, product_id, quantity, price
- **Foreign Keys:** order_id → orders(id), product_id → products(id)


## Next Steps

After setup is complete:
1. Start the backend server: `npm run server:dev`
2. Start the frontend: `npm run dev`
3. Test the application and watch tables update in pgAdmin:
   - Add items to cart → check `cart` table
   - Complete checkout → check `orders` and `order_items` tables

## start/end cmds

```bash
# Create tables
npm run db:migrate

# Add demo data
npm run db:seed

# Start backend
npm run server:dev

# Start frontend
npm run dev
```

