# Artisan Marketplace Backend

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

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=artisan_marketplace
DB_USER=postgres
DB_PASSWORD=password_here

# JWT Configuration
JWT_SECRET=super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# Server Configuration
PORT=3001
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### 3. Database Migration
```bash
npm run db:migrate
```

### 4. Seed Demo Data (Optional)
```bash
npm run db:seed
```

### 5. Start the Server

#### Development Mode (with auto-restart)
```bash
npm run server:dev
```

#### Production Mode
```bash
npm run server
```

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

## Project Structure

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

## Security Features Implemented so far

- Password hashing with bcrypt
- JWT token authentication
- Input validation
- CORS protection
- SQL injection prevention with parameterized queries
