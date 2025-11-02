# Step-by-Step: How to Run Chroma Confections

## Prerequisites Check

**First, check if you have Node.js installed:**
```bash
node --version
npm --version
```

**If you get "command not found":**
- Download Node.js from: https://nodejs.org/ (install the LTS version)
- Restart your terminal after installation

---

## STEP-BY-STEP INSTRUCTIONS

### STEP 1: Install Node.js (If Needed)

1. Go to https://nodejs.org/
2. Download the LTS version
3. Install it
4. Restart your terminal

---

### STEP 2: Setup Backend (Terminal 1)

**Open your first terminal window:**

```bash
# 1. Navigate to backend folder
cd /Users/sankalpnarula/Desktop/incubyte/backend

# 2. Install all backend dependencies
npm install

# 3. Create .env file (if it doesn't exist)
echo 'DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=3001' > .env

# 4. Generate Prisma Client
npm run prisma:generate

# 5. Create database and tables
npm run prisma:migrate
# When asked for migration name, type: init
# Press Enter

# 6. Start the backend server
npm run dev
```

**✅ You should see: "Server running on port 3001"**

**⚠️ Keep this terminal open and running!**

---

### STEP 3: Setup Frontend (Terminal 2)

**Open a NEW terminal window** (don't close Terminal 1):

```bash
# 1. Navigate to frontend folder
cd /Users/sankalpnarula/Desktop/incubyte/frontend

# 2. Install all frontend dependencies
npm install

# 3. Start the frontend server
npm run dev
```

**✅ You should see:**
```
  VITE v5.0.8  ready in 500 ms
  ➜  Local:   http://localhost:3000/
```

**⚠️ Keep this terminal open too!**

---

### STEP 4: Open the Application

1. Open your web browser (Chrome, Firefox, Safari, etc.)
2. Go to: **http://localhost:3000**
3. You should see the Chroma Confections homepage!

---

### STEP 5: Create Your First Account

1. Click the **"Register"** button (top right)
2. Fill in:
   - Name: Your name
   - Email: your.email@example.com
   - Password: (at least 6 characters)
3. Click **"Register"**
4. You're now logged in!

---

### STEP 6: (Optional) Make Yourself Admin

**To access the Admin Panel:**

1. In **Terminal 1** (backend), press `Ctrl+C` to stop the server
2. Run:
   ```bash
   npm run prisma:studio
   ```
3. A browser window will open with Prisma Studio
4. Click on **"User"** table
5. Find your user account
6. Click on your user to edit
7. Change `role` field from `USER` to `ADMIN`
8. Click **"Save 1 change"**
9. Close Prisma Studio
10. In Terminal 1, restart the backend:
    ```bash
    npm run dev
    ```
11. Refresh your browser at http://localhost:3000
12. You should now see **"Admin Panel"** link in the navbar!

---

## Quick Reference Commands

### Start Backend
```bash
cd /Users/sankalpnarula/Desktop/incubyte/backend
npm run dev
```

### Start Frontend
```bash
cd /Users/sankalpnarula/Desktop/incubyte/frontend
npm run dev
```

### Run Tests
```bash
cd /Users/sankalpnarula/Desktop/incubyte/backend
npm test
```

### View Database
```bash
cd /Users/sankalpnarula/Desktop/incubyte/backend
npm run prisma:studio
```

---

## Troubleshooting

### ❌ Error: "npm: command not found"
**Fix**: Install Node.js from https://nodejs.org/

### ❌ Error: "Port 3001 already in use"
**Fix**: Find and kill the process:
```bash
lsof -ti:3001 | xargs kill
```

### ❌ Error: "Port 3000 already in use"
**Fix**: 
```bash
lsof -ti:3000 | xargs kill
```

### ❌ Error: "Cannot find module '@prisma/client'"
**Fix**: 
```bash
cd backend
npm run prisma:generate
```

### ❌ Error: Database not found
**Fix**: 
```bash
cd backend
npm run prisma:migrate
# Enter: init
```

### ❌ Frontend shows "Network Error"
**Fix**: Make sure backend is running on port 3001!

---

## What You Should See

✅ **Terminal 1 (Backend)**: 
```
Server running on port 3001
```

✅ **Terminal 2 (Frontend)**: 
```
  ➜  Local:   http://localhost:3000/
```

✅ **Browser**: Chroma Confections homepage with sweets displayed

---

## Testing the Application

1. **Search**: Type in the search box (e.g., "gummy")
2. **Filter by Color**: Use the color dropdown
3. **Filter by Category**: Type in category field (e.g., "Gummies")
4. **Price Range**: Enter min/max prices
5. **Purchase**: Login and click "Purchase" button
6. **Admin Panel** (if admin): Click "Admin Panel" to manage sweets

---

## Stopping the Application

**To stop servers:**
- In each terminal, press `Ctrl+C`
- This stops the respective server

---

**That's it! Your application is now running! 🎉**

