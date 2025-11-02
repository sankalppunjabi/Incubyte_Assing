# Generating Test Report

To generate the test coverage report as required, follow these steps:

## Steps

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

3. **Run database migrations** (to add category field):
   ```bash
   npm run prisma:migrate
   # Enter migration name: add_category_field
   ```

4. **Generate Prisma Client** (if schema changed):
   ```bash
   npm run prisma:generate
   ```

5. **Run tests with coverage**:
   ```bash
   npm test -- --coverage
   ```

6. **View the report**:
   - The coverage report will be displayed in the terminal
   - An HTML report will be generated in `backend/coverage/index.html`
   - Open `backend/coverage/index.html` in your browser for a detailed view

## Expected Coverage

The test suite includes:
- ✅ Auth tests (register, login, validation)
- ✅ Sweets API tests (GET, search with filters)
- ✅ Admin API tests (CRUD, restock, purchase, feature)

## Adding Test Report to README

After generating the report, you can:
1. Take a screenshot of the coverage report
2. Add it to the README.md in the screenshots section
3. Or include the coverage percentages in text format

Example coverage output format:
```
Test Suites: 3 passed, 3 total
Tests:       25 passed, 25 total
Coverage:    85% statements, 90% branches, 88% functions, 85% lines
```

