# Quick Start Guide

## Prerequisites
Make sure you have Node.js (v18+) installed. Check with:
```bash
node --version
npm --version
```

## Step-by-Step Setup

### 1. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create the `.env` file:
```bash
# Copy the example env file (or create it manually)
# The .env file should contain:
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=3001
```

Generate Prisma Client:
```bash
npm run prisma:generate
```

Run database migrations:
```bash
npm run prisma:migrate
```
When prompted for a migration name, you can use: `init`

Start the backend server:
```bash
npm run dev
```

The backend should now be running on `http://localhost:3001`

### 2. Frontend Setup

Open a NEW terminal window and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the frontend development server:
```bash
npm run dev
```

The frontend should now be running on `http://localhost:3000`

## Accessing the Application

1. Open your browser and go to: `http://localhost:3000`
2. Register a new account to get started
3. To create an admin user, you can either:
   - Use Prisma Studio: `cd backend && npm run prisma:studio`
   - Manually update the user role in the database

## Running Tests

To run backend tests:
```bash
cd backend
npm test
```

To run tests with coverage:
```bash
cd backend
npm test -- --coverage
```

## Troubleshooting

- **Port already in use**: Change the PORT in `backend/.env` or `frontend/vite.config.ts`
- **Database errors**: Make sure you ran `npm run prisma:migrate` in the backend directory
- **Module not found**: Run `npm install` again in the respective directory

