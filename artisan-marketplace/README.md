# Artisan Marketplace

A full-stack marketplace application for artisans to sell their handmade products, built with React, TypeScript, Node.js, and PostgreSQL.

## Features

- **User Authentication**: Secure login/register with JWT tokens
- **Role-based Access**: Buyer, Seller, and Admin roles
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- **Secure Backend**: Express.js API with PostgreSQL database
- **Real-time Updates**: Responsive design with modern UX

## Tech Stack

### Frontend
- React 19 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Radix UI components
- React Hook Form for forms

### Backend
- Node.js with Express
- PostgreSQL database
- JWT authentication
- bcrypt for password hashing
- CORS enabled

## Quick Start

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 1. Clone and Install
```bash
git clone <repository-url>
cd artisan-marketplace
npm install
```

### 2. Database Setup
1. Install PostgreSQL and create a database named `artisan_marketplace`
2. Update database credentials in `server/.env` (see Backend Setup below)

### 3. Backend Setup
```bash
# Create environment file
npm run setup:env

# Run database migrations
npm run db:migrate

# Seed demo data (optional)
npm run db:seed

# Start backend server
npm run server:dev
```

### 4. Frontend Setup
```bash
# Start frontend development server
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Project Structure

```
artisan-marketplace/
├── src/                    # Frontend React app
│   ├── Components/         # React components
│   ├── Contexts/          # React contexts (Auth, Cart)
│   ├── Data/             # Mock data
│   └── Styles/           # CSS styles
├── server/               # Backend Node.js app
│   ├── config/           # Database configuration
│   ├── middleware/       # Express middleware
│   ├── routes/           # API routes
│   ├── scripts/          # Database scripts
│   └── index.js          # Server entry point
└── public/               # Static assets
```

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - User login
- `GET /profile` - Get user profile (requires token)

## Development

### Available Scripts

#### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

#### Backend
- `npm run server` - Start production server
- `npm run server:dev` - Start development server with auto-restart
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed demo data
- `npm run setup:env` - Create environment file

## License

This project is licensed under the MIT License.
