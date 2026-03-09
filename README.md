# FinEdge - Personal Finance & Expense Tracker API

A RESTful API backend for personal finance tracking built with Node.js and Express. This project demonstrates asynchronous programming, modular MVC architecture, middleware implementation, and clean REST design.

## Features

- ✅ User registration and authentication
- ✅ Income and expense transaction management (CRUD operations)
- ✅ Budget tracking with monthly goals
- ✅ Income-expense summary with caching
- ✅ Transaction analytics and filtering
- ✅ Monthly trends analysis
- ✅ Request logging and error handling
- ✅ Rate limiting and CORS support

## Project Structure

```
src/
├── app.js                 # Main application entry point
├── routes/                # Route definitions
│   ├── userRoutes.js
│   └── transactionRoutes.js
├── controllers/           # Request handlers
│   ├── userController.js
│   └── transactionController.js
├── services/              # Business logic
│   ├── userService.js
│   ├── transactionService.js
│   └── summaryService.js
├── models/                # Data access layer
│   ├── userModel.js
│   ├── transactionModel.js
│   └── budgetModel.js
├── middleware/            # Custom middleware
│   ├── errorHandler.js
│   ├── logger.js
│   └── validator.js
├── utils/                 # Utility functions
│   ├── errors.js
│   ├── fileHelper.js
│   └── analytics.js
└── data/                  # JSON file storage
    ├── users.json
    ├── transactions.json
    └── budgets.json
```

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd at
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=3000
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## API Endpoints

### Health Check
- **GET** `/health` - Verify server is running

### User Management
- **POST** `/users` - Register a new user
  ```json
  {
    "email": "user@example.com",
    "name": "John Doe",
    "password": "password123"
  }
  ```

### Transactions
- **POST** `/transactions` - Add a new transaction
  ```json
  {
    "type": "expense",
    "category": "Food",
    "amount": 50,
    "date": "2024-01-15",
    "userId": "user1"
  }
  ```

- **GET** `/transactions` - Get all transactions
  - Query params: `userId` (optional)

- **GET** `/transactions/:id` - Get a single transaction

- **PATCH** `/transactions/:id` - Update a transaction
  ```json
  {
    "amount": 75,
    "category": "Restaurant"
  }
  ```

- **DELETE** `/transactions/:id` - Delete a transaction

### Summary & Analytics
- **GET** `/summary` - Get income-expense summary
  - Query params: `userId` (optional)
  - Returns: total income, total expenses, balance, category breakdown
  - **Note**: Results are cached for 60 seconds

- **GET** `/transactions/analytics` - Get analytics and filtered transactions
  - Query params:
    - `userId` (optional)
    - `category` (optional)
    - `type` (optional: "income" or "expense")
    - `startDate` (optional)
    - `endDate` (optional)
    - `trends=true` (optional: get monthly trends)

## Example API Usage

### Register a User
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "name": "John Doe",
    "password": "password123"
  }'
```

### Add an Expense
```bash
curl -X POST http://localhost:3000/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "type": "expense",
    "category": "Food",
    "amount": 50,
    "date": "2024-01-15",
    "userId": "user1"
  }'
```

### Get Summary
```bash
curl http://localhost:3000/summary?userId=user1
```

### Get Monthly Trends
```bash
curl http://localhost:3000/transactions/analytics?trends=true&userId=user1
```

## Testing

Run tests:
```bash
npm test
```

Test coverage includes:
- User registration
- Transaction CRUD operations
- Summary calculations

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Jest** - Testing framework
- **Supertest** - HTTP assertion library
- **express-rate-limit** - Rate limiting middleware
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## Key Features Implementation

### 1. MVC Architecture
- Clear separation of concerns with Models, Views (Controllers), and Routes
- Reusable services for business logic
- Modular route handlers

### 2. Async/Await
- All database/file operations use async/await
- Proper error handling with try-catch blocks

### 3. Middleware
- **Logger**: Logs all incoming requests with timestamp and IP
- **Validator**: Validates transaction input data
- **Error Handler**: Global error handling middleware
- **Rate Limiter**: Limits requests to 100 per 15 minutes per IP

### 4. Custom Error Classes
- `AppError` - Base error class
- `ValidationError` - For validation failures
- `NotFoundError` - For resource not found errors

### 5. File Persistence
- Uses `fs/promises` for async file operations
- JSON-based data storage
- Automatic file creation and error handling

### 6. Bonus Features
- **Analytics & Reporting**: Monthly trends, category filtering, date range filtering
- **Advanced Middleware**: Rate limiting, CORS, request logging
- **Caching**: In-memory cache with TTL (60 seconds) for summary endpoint

## Environment Variables

- `PORT` - Server port (default: 3000)
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Environment mode (development/production)

## Error Handling

The API uses a centralized error handling middleware that:
- Catches all errors
- Returns consistent error responses
- Logs errors for debugging
- Handles validation and not found errors appropriately

## Rate Limiting

API requests are rate-limited to:
- 100 requests per 15 minutes per IP address
- Helps prevent abuse and ensures fair usage

## Data Storage

Currently uses JSON file-based storage. Data files are stored in `src/data/`:
- `users.json` - User data
- `transactions.json` - Transaction data
- `budgets.json` - Budget data

## Future Enhancements

- MongoDB integration for production use
- JWT-based authentication (currently mock)
- Password hashing with bcrypt
- Budget alerts and notifications
- Export transactions to CSV/PDF
- Multi-currency support

## License

ISC

## Author

Your Name

## Submission

GitHub Repository: [Your Repository URL]
