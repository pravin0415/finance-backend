# Contributing Guide

Thanks for considering contributing to this project! Here are some guidelines to help you get started.

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Install dependencies: `npm install`
4. Create a `.env` file (copy from `.env.example`)
5. Run the dev server: `npm run dev`

## Code Style

- Use 2 spaces for indentation
- Add comments for complex logic
- Keep functions focused and small
- Use descriptive variable names
- Follow the existing code structure

## Project Structure

```
src/
├── config/       - Configuration files (database, constants)
├── controllers/  - Handle HTTP requests/responses
├── middleware/   - Express middleware (auth, validation, errors)
├── models/       - Database queries
├── routes/       - Route definitions
├── services/     - Business logic
└── validators/   - Input validation rules
```

## Making Changes

1. Create a new branch: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Test your changes manually (we don't have automated tests yet)
4. Commit with a clear message: `git commit -m "Add feature X"`
5. Push to your fork: `git push origin feature/your-feature-name`
6. Create a pull request

## Commit Messages

- Use present tense: "Add feature" not "Added feature"
- Be descriptive but concise
- Reference issues if applicable: "Fix #123"

Examples:
- `Add pagination to records endpoint`
- `Fix authentication middleware bug`
- `Update README with new examples`

## Database Changes

If you modify the database schema:
1. Update the `setupTables()` function in `src/config/database.js`
2. Document the changes in your PR
3. Consider backward compatibility

## Adding New Features

When adding new features:
1. Follow the existing layered architecture
2. Add appropriate validation
3. Handle errors properly
4. Update API documentation
5. Consider authorization/permissions

## Testing

Currently, we don't have automated tests (PRs welcome!). Please test manually:
- Test all affected endpoints
- Try edge cases and error scenarios
- Verify authorization works correctly
- Check that validation catches invalid input

## Questions?

Feel free to open an issue if you have questions or need clarification!
