# Chroma Confections - Sweet Shop Management System

A full-stack web application for managing a colorful sweet shop with user authentication, admin controls, and inventory management.

## Project Description

**Chroma Confections** is a modern sweet shop management system that allows users to browse and purchase colorful sweets while providing administrators with comprehensive inventory management tools. The application features a beautiful, color-coded interface where each sweet has a unique color, a "Deal of the Day" feature, and real-time inventory tracking with low stock alerts.

### Key Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Role-Based Access**: Separate user and admin roles with protected routes
- **Color-Coded Sweets**: Each sweet has a visual color representation
- **Deal of the Day**: Admin can feature a sweet, which automatically unfeatures others
- **Low Stock Alerts**: Visual warnings when stock is 10 or less
- **Search & Filter**: Search by name/description and filter by color
- **Admin Panel**: Complete CRUD operations for managing sweets
- **Atomic Purchases**: Thread-safe inventory decrements for purchases

## Tech Stack

### Backend
- **Runtime**: Node.js with Express
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **Testing**: Jest and Supertest
- **Authentication**: JWT (JSON Web Tokens)

### Frontend
- **Framework**: React with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the `backend` directory:
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   PORT=3001
   ```

4. **Generate Prisma Client**:
   ```bash
   npm run prisma:generate
   ```

5. **Run database migrations**:
   ```bash
   npm run prisma:migrate
   ```

6. **Start the development server**:
   ```bash
   npm run dev
   ```

   The backend API will be available at `http://localhost:3001`

7. **Run tests** (optional):
   ```bash
   npm test
   ```

8. **Generate test coverage report**:
   ```bash
   npm test -- --coverage
   ```

### Frontend Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

   The frontend application will be available at `http://localhost:3000`

4. **Build for production** (optional):
   ```bash
   npm run build
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token

### Sweets (Public)
- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search?q={query}&color={color}&category={category}&minPrice={min}&maxPrice={max}` - Search sweets by name/description/category, filter by color/category, and filter by price range

### Sweets (User - Requires Auth)
- `POST /api/sweets/:id/purchase` - Purchase a sweet (decrements stock atomically)

### Sweets (Admin - Requires Auth + Admin Role)
- `POST /api/sweets` - Create a new sweet
- `PUT /api/sweets/:id` - Update a sweet
- `DELETE /api/sweets/:id` - Delete a sweet
- `POST /api/sweets/:id/restock` - Restock a sweet (adds quantity)
- `POST /api/sweets/:id/feature` - Feature a sweet as "Deal of the Day" (uses transaction to unfeature others)

## Database Schema

### User Model
- `id`: Integer (Primary Key)
- `email`: String (Unique)
- `password`: String (Hashed)
- `name`: String
- `role`: Enum (USER | ADMIN)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Sweet Model
- `id`: Integer (Primary Key)
- `name`: String
- `description`: String (Optional)
- `category`: String
- `price`: Float
- `stock`: Integer
- `color`: String
- `isFeatured`: Boolean
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Creating an Admin User

By default, new users are created with the `USER` role. To create an admin user, you can:

1. Use Prisma Studio:
   ```bash
   cd backend
   npm run prisma:studio
   ```
   Then manually update a user's role to `ADMIN` in the interface.

2. Or modify the registration endpoint temporarily to create admin users.

## Project Structure

```
incubyte/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── __tests__/          # Test files
│   │   ├── controllers/       # Route controllers
│   │   ├── middleware/        # Auth and validation middleware
│   │   ├── routes/            # API routes
│   │   ├── utils/             # Utilities (Prisma, JWT)
│   │   └── index.ts           # Entry point
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── components/        # React components
    │   ├── contexts/          # React contexts (Auth)
    │   ├── pages/             # Page components
    │   ├── App.tsx            # Main app component
    │   ├── main.tsx           # Entry point
    │   └── index.css          # Global styles
    ├── package.json
    └── vite.config.ts
```

## Testing

The backend follows Test-Driven Development (TDD) principles with comprehensive test coverage:

- **Auth Tests**: Registration, login, validation
- **Sweets Tests**: GET endpoints, search with color filter
- **Admin Tests**: CRUD operations, restock, purchase, feature

Run tests with coverage:
```bash
cd backend
npm test -- --coverage
```

## My AI Usage

This project was developed with significant assistance from AI coding assistants, specifically using **Cursor AI** (powered by Claude and other AI models) throughout the development process.

### AI Tools Used
- **Cursor AI**: Primary AI coding assistant used for the entire project
- **Claude (via Cursor)**: Used for code generation, architecture decisions, and debugging

### How AI Was Utilized

1. **Project Scaffolding & Setup**
   - AI generated the initial project structure following best practices
   - Created all configuration files (tsconfig.json, jest.config.js, tailwind.config.js, etc.)
   - Set up Prisma schema with proper relationships and enums

2. **Test-Driven Development (TDD)**
   - AI wrote comprehensive test suites BEFORE implementation for all backend endpoints
   - Generated test cases for auth (register/login), sweets API, and admin operations
   - Created test setup with proper mocking and database cleanup

3. **Backend Development**
   - Generated Express routes, controllers, and middleware following RESTful principles
   - Implemented JWT authentication with proper token generation and verification
   - Created Prisma transaction logic for the "feature" endpoint to ensure only one sweet is featured at a time
   - Implemented atomic inventory decrement operations for purchases to prevent race conditions

4. **Frontend Development**
   - Generated React components following modern best practices
   - Created AuthContext for state management (avoiding Redux as per requirements)
   - Built responsive UI components with Tailwind CSS
   - Implemented protected routes and admin-only routes

5. **Code Quality & Architecture**
   - AI helped ensure clean, minimal code without over-engineering
   - Suggested proper TypeScript types and interfaces
   - Generated validation middleware using express-validator
   - Created reusable utility functions for JWT and Prisma client

### Specific Interactions That Were Helpful

- **Prisma Transaction Implementation**: Asked AI how to implement the feature endpoint transaction, and it provided the exact Prisma transaction syntax to unfeature all sweets and feature one atomically.

- **SQLite Case-Insensitive Search**: AI provided a solution for case-insensitive search in SQLite by combining Prisma queries with manual filtering.

- **React Context Pattern**: AI suggested using React Context over Redux for state management, keeping the stack lightweight as required.

- **Test Coverage**: AI generated comprehensive test cases covering edge cases like duplicate emails, invalid credentials, stock depletion, etc.

### Impact on Development

- **Speed**: Development was significantly faster with AI assistance. The entire 8-phase project was completed in a single session that would have taken days manually.

- **Quality**: AI helped maintain consistency across the codebase, ensuring proper error handling, validation, and following TypeScript best practices.

- **Learning**: Working with AI provided insights into modern patterns (Prisma transactions, atomic operations, React Context patterns) that improved the final implementation.

- **Testing**: AI-generated tests were comprehensive and caught potential issues early, ensuring robust endpoints before implementation.

### Reflection

While AI was instrumental in generating code quickly, I maintained full understanding of the codebase by:
- Reviewing all AI-generated code before accepting
- Understanding the architecture decisions
- Running and debugging tests myself
- Making manual adjustments where needed

The AI acted as a powerful pair-programming partner, but I remained the primary architect and decision-maker for the project structure and requirements fulfillment.

## Screenshots

*[Add screenshots of your application here]*

### Recommended Screenshots:
1. **Home Page**: Showing the sweet shop with Deal of the Day
2. **Search & Filter**: Demonstrating search by name, category filter, and price range
3. **Admin Panel**: Showing the admin interface with CRUD operations
4. **Sweet Card with Low Stock Alert**: Showing the "Only X left!" message
5. **User Authentication**: Login/Register pages

To add screenshots:
1. Take screenshots of your running application
2. Save them in a `screenshots/` folder
3. Add them to this section using markdown:
   ```markdown
   ![Home Page](./screenshots/home-page.png)
   ![Admin Panel](./screenshots/admin-panel.png)
   ```

## Migration Note

**Important**: After pulling the latest changes, you need to run a database migration to add the `category` field:

```bash
cd backend
npm run prisma:migrate
# When prompted, enter a migration name like: add_category_field
```

If you have existing data, you may need to manually update existing sweets to include a category value.

## License

ISC

# Incubyte_Assing
