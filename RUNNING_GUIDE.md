# Complete Running Guide for Chroma Confections

## Prerequisites: Install Node.js First!

If you don't have Node.js installed, download and install it first:

**For macOS:**
```bash
# Using Homebrew (recommended)
brew install node

# Or download from: https://nodejs.org/
```

**For Windows:**
- Download from: https://nodejs.org/
- Install the LTS version

**Verify Installation:**
```bash
node --version  # Should show v18 or higher
npm --version   # Should show version 9 or higher
```

---

## Complete Setup Instructions

### STEP 1: Open Terminal

Open your terminal application:
- **macOS**: Terminal.app or iTerm
- **Windows**: Command Prompt or PowerShell
- **Linux**: Your terminal emulator

---

### STEP 2: Navigate to Project Directory

```bash
cd /Users/sankalpnarula/Desktop/incubyte
```

---

### STEP 3: Setup Backend (First Terminal)

#### 3.1: Go to backend directory
```bash
cd backend
```

#### 3.2: Install dependencies
```bash
npm install
```
**Expected time**: 1-2 minutes

#### 3.3: Verify .env file exists
```bash
cat .env
```
Should show:
```
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=3001
```

If it doesn't exist, create it:
```bash
cat > .env << 'EOF'
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=3001
EOF
```

#### 3.4: Generate Prisma Client
```bash
npm run prisma:generate
```
**Expected output**: "Generated Prisma Client..."

#### 3.5: Run database migration
```bash
npm run prisma:migrate
```

When prompted, enter:
```
init
```

Press Enter.

**This will create the database with all tables!**

#### 3.6: Start backend server
```bash
npm run dev
```

**Expected output:**
```
Server running on port 3001
```

**✅ Backend is now running! Keep this terminal open.**

---

### STEP 4: Setup Frontend (Second Terminal)

#### 4.1: Open a NEW terminal window

**IMPORTANT**: Don't close the first terminal! Open a second one.

#### 4.2: Navigate to project directory
```bash
cd /Users/sankalpnarula/Desktop/incubyte
```

#### 4.3: Go to frontend directory
```bash
cd frontend
```

#### 4.4: Install dependencies
```bash
npm install
```
**Expected time**: 1-2 minutes

#### 4.5: Start frontend server
```bash
npm run dev
```

**Expected output:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

**✅ Frontend is now running!**

---

### STEP 5: Access the Application

1. **Open your web browser**
2. **Go to**: http://localhost:3000
3. **You should see**: The Chroma Confections homepage!

---

## Using the Application

### First Time Setup

1. **Register a new account**
   - Click "Register"
   - Enter your name, email, and password
   - Click "Register"

2. **Create an Admin User** (Optional)
   
   If you want admin access, you need to make your user an admin:

   In your **backend terminal**, run:
   ```bash
   npm run prisma:studio
   ```
   
   This opens Prisma Studio in your browser:
   - Find your user in the User table
   - Click on your user
   - Change `role` from `USER` to `ADMIN`
   - Click "Save 1 change"

---

## Quick Commands Reference

### Start Backend
```bash
cd backend
npm run dev
```

### Start Frontend
```bash
cd frontend
npm run dev
```

### Run Tests
```bash
cd backend
npm test
```

### Run Tests with Coverage
```bash
cd backend
npm test -- --coverage
```

### View Database
```bash
cd backend
npm run prisma:studio
```

---

## Troubleshooting

### ❌ "npm not found"
**Solution**: Install Node.js from https://nodejs.org/

### ❌ "Port 3001 already in use"
**Solution**: Kill the process using that port
```bash
# macOS/Linux
lsof -ti:3001 | xargs kill

# Or change PORT in backend/.env to 3002
```

### ❌ "Port 3000 already in use"
**Solution**: Kill the process
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill

# Or change port in frontend/vite.config.ts
```

### ❌ "Module not found"
**Solution**: Reinstall dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### ❌ Database errors
**Solution**: Delete and recreate database
```bash
cd backend
rm -f prisma/dev.db
npm run prisma:migrate
# Enter: init
```

### ❌ "Cannot find module '@prisma/client'"
**Solution**: 
```bash
cd backend
npm run prisma:generate
```

---

## Expected URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

---

## What to Do Next

1. ✅ Both servers are running
2. ✅ Application is open in browser
3. ✅ Register a new account
4. ✅ (Optional) Make yourself admin
5. ✅ Start testing the application!

---

## Features to Try

1. **Browse Sweets**: View all available sweets on the home page
2. **Search**: Try searching by name (e.g., "gummy")
3. **Filter by Color**: Select a color from the dropdown
4. **Filter by Category**: Type a category (e.g., "Gummies")
5. **Price Range**: Enter min/max prices
6. **Purchase**: Login and click "Purchase" on any sweet
7. **Low Stock Alert**: Look for "Only X left!" messages
8. **Admin Panel**: (If admin) Manage sweets, restock, feature items

---

**Need Help?** Check the README.md for more details!

