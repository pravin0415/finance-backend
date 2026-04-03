# API Documentation

## Authentication

All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-token-here>
```

### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "name": "Admin User",
      "email": "admin@example.com",
      "role": "admin",
      "status": "active"
    }
  }
}
```

### Register (Admin Only)
```
POST /api/auth/register
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "editor"
}
```

## Records

### List Records
```
GET /api/records?type=expense&category=food&page=1&limit=10
Authorization: Bearer <token>

Query Parameters:
- type (optional): income | expense
- category (optional): food, transport, utilities, etc.
- date_from (optional): YYYY-MM-DD
- date_to (optional): YYYY-MM-DD
- page (optional): default 1
- limit (optional): default 50, max 100

Response:
{
  "success": true,
  "data": {
    "records": [...],
    "pagination": {
      "total": 100,
      "page": 1,
      "limit": 10,
      "totalPages": 10
    }
  }
}
```

### Get Single Record
```
GET /api/records/:id
Authorization: Bearer <token>
```

### Create Record
```
POST /api/records
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 50.00,
  "type": "expense",
  "category": "food",
  "date": "2024-03-15",
  "notes": "Lunch at restaurant"
}
```

### Update Record
```
PUT /api/records/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 55.00,
  "notes": "Updated lunch amount"
}
```

### Delete Record
```
DELETE /api/records/:id
Authorization: Bearer <token>
```

## Dashboard

### Get Summary
```
GET /api/dashboard/summary?date_from=2024-01-01&date_to=2024-12-31
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "totalIncome": 5000.00,
    "totalExpense": 3500.00,
    "balance": 1500.00,
    "recordCounts": {
      "total_records": 120,
      "income_count": 45,
      "expense_count": 75
    }
  }
}
```

### Get Monthly Trends
```
GET /api/dashboard/trends?year=2024
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "year": 2024,
    "trends": [
      {
        "month": "01",
        "income": 4500.00,
        "expense": 2800.00
      },
      ...
    ]
  }
}
```

### Get Category Breakdown
```
GET /api/dashboard/categories?type=expense
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "type": "expense",
    "breakdown": [
      {
        "category": "food",
        "count": 25,
        "total": 1250.00,
        "average": 50.00
      },
      ...
    ]
  }
}
```

## Users (Admin Only)

### List Users
```
GET /api/users
Authorization: Bearer <admin-token>
```

### Get User
```
GET /api/users/:id
Authorization: Bearer <admin-token>
```

### Update User
```
PUT /api/users/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Updated Name",
  "role": "viewer",
  "status": "active"
}
```

### Toggle User Status
```
POST /api/users/:id/toggle-status
Authorization: Bearer <admin-token>
```

## Error Responses

All errors follow this format:
```json
{
  "error": "Error message",
  "details": [
    {
      "field": "email",
      "message": "Please provide a valid email address",
      "value": "invalid-email"
    }
  ]
}
```

Common status codes:
- 400: Validation error
- 401: Unauthorized (invalid/missing token)
- 403: Forbidden (insufficient permissions)
- 404: Not found
- 409: Conflict (duplicate email, etc.)
- 500: Server error

## Categories

### Income Categories
- salary
- freelance
- investment
- other_income

### Expense Categories
- food
- transport
- utilities
- entertainment
- healthcare
- shopping
- other_expense
