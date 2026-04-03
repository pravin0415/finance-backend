# Quick Start Guide

Get up and running with the Finance Tracker API in 5 minutes!

## Prerequisites

- Node.js 18 or higher installed
- npm or yarn package manager

## Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start
```

That's it! The server will:
- Start on port 3000
- Create a SQLite database automatically
- Create a default admin user

## Default Admin Account

```
Email: admin@example.com
Password: admin123
```

**⚠️ Change this password immediately in production!**

## Your First API Call

### 1. Login to get a token

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

You'll get back a JWT token. Copy it for the next steps.

### 2. Create a financial record

```bash
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "amount": 50.00,
    "type": "expense",
    "category": "food",
    "date": "2024-03-15",
    "notes": "Lunch at cafe"
  }'
```

### 3. View your dashboard

```bash
curl -X GET http://localhost:3000/api/dashboard/summary \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Next Steps

- Read the [full API documentation](API.md)
- Check out [Postman examples](POSTMAN.md)
- Run the test script: `node test-api.js`
- Create more users with different roles
- Explore the dashboard endpoints

## Common Tasks

### Create a new user
```bash
# Must be logged in as admin
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword",
    "role": "editor"
  }'
```

### Filter records by date
```bash
curl -X GET "http://localhost:3000/api/records?date_from=2024-01-01&date_to=2024-12-31" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Get monthly trends
```bash
curl -X GET "http://localhost:3000/api/dashboard/trends?year=2024" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Troubleshooting

### Port already in use
Change the port in `server.js` or set environment variable:
```bash
PORT=8080 npm start
```

### Database locked error
Close any SQLite browser connections and restart the server.

### Token expired
Login again to get a new token. Tokens expire after 24 hours.

## Development Mode

Want auto-reload on file changes?

```bash
npm run dev
```

This uses nodemon to watch for changes and restart automatically.

## Project Structure

```
├── src/
│   ├── config/         # Database and app config
│   ├── controllers/    # Request handlers
│   ├── middleware/     # Auth, validation, errors
│   ├── models/         # Database queries
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   └── validators/     # Input validation
├── app.js              # Express app setup
├── server.js           # Server entry point
└── database.sqlite     # SQLite database (auto-created)
```

## Need Help?

- Check the [API documentation](API.md)
- Read the [Contributing guide](CONTRIBUTING.md)
- Look at example code in the controllers
- Open an issue on GitHub

Happy coding! 🚀
