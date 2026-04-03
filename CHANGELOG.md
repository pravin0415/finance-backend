# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2024-03-15

### Added
- Initial release
- User authentication with JWT tokens
- Role-based access control (Admin, Editor, Viewer)
- Financial record management (CRUD operations)
- Dashboard with summaries and trends
- Category-based tracking
- Monthly trend analysis
- SQLite database integration
- Input validation with express-validator
- Error handling middleware
- Pagination support for record listing
- Date range filtering
- API documentation

### Security
- Password hashing with bcrypt (12 rounds)
- JWT token authentication
- Role-based authorization
- Account status management (active/inactive)

### Database
- Users table with role and status fields
- Records table with foreign key to users
- Automatic admin user creation on first run
- SQLite with better-sqlite3 driver

### API Endpoints
- Authentication: `/api/auth/login`, `/api/auth/register`
- Records: Full CRUD at `/api/records`
- Dashboard: `/api/dashboard/summary`, `/api/dashboard/trends`, `/api/dashboard/categories`
- Users: Admin management at `/api/users`

## Future Plans

### [1.1.0] - Planned
- [ ] Add unit and integration tests
- [ ] Implement rate limiting
- [ ] Add request logging middleware
- [ ] Environment variable configuration
- [ ] Database migration system
- [ ] Swagger/OpenAPI documentation
- [ ] Export records to CSV/Excel
- [ ] Budget tracking features
- [ ] Recurring transaction support

### [1.2.0] - Planned
- [ ] Multi-currency support
- [ ] Expense categories customization
- [ ] Email notifications
- [ ] Two-factor authentication
- [ ] Password reset functionality
- [ ] User activity logs
- [ ] Advanced reporting features
