# Finance Tracker Backend

A straightforward REST API for managing financial records - built with Express and SQLite.

## What It Does

- User authentication with JWT tokens
- Track income and expenses with categories
- Role-based access (admin, editor, viewer)
- Simple dashboard with summaries
- SQLite database (easy setup, no server needed)

## Getting Started

### Prerequisites

- Node.js 18 or higher

### Installation

```bash
npm install
npm start
```

The server runs on port 3000 by default.

## API Overview

### Authentication
- `POST /api/auth/register` - Create new user (admin only)
- `POST /api/auth/login` - Get JWT token

### Records
- `GET /api/records` - List all records (with filters)
- `GET /api/records/:id` - Get single record
- `POST /api/records` - Create new record
- `PUT /api/records/:id` - Update record
- `DELETE /api/records/:id` - Delete record

### Dashboard
- `GET /api/dashboard/summary` - Get financial overview
- `GET /api/dashboard/trends` - Get spending trends

### Users (Admin only)
- `GET /api/users` - List all users
- `GET /api/users/:id` - Get user details
- `PUT /api/users/:id` - Update user
- `POST /api/users/:id/toggle-status` - Activate/deactivate user

## User Roles

**Admin** - Full access to everything including user management
**Editor** - Can create, edit, and delete records
**Viewer** - Read-only access to records and dashboard

## Project Structure

```
src/
  config/       - Database and app configuration
  controllers/  - Request handlers
  middleware/   - Auth, validation, error handling
  models/       - Database queries
  routes/       - API route definitions
  services/     - Business logic layer
  validators/   - Input validation rules
```

## Notes

- The database file (`database.sqlite`) is created automatically on first run
- JWT secret is hardcoded (change this for production!)
- Password hashing uses bcrypt with 12 rounds
- All timestamps are in ISO format

## TODO

- [ ] Add unit tests
- [ ] Implement rate limiting
- [ ] Add logging middleware
- [ ] Create database migration system
- [ ] Add API documentation (Swagger?)
