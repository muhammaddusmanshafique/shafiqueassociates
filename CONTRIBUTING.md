# Contributing Guide

Thank you for your interest in contributing to the M. Shafique Associates website project!

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/FYPPROJECT.git
   cd FYPPROJECT
   ```
3. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Code Style

- Follow TypeScript best practices
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused
- Follow existing code patterns

### TypeScript Guidelines

- Use TypeScript strict mode
- Define interfaces for all data structures
- Avoid `any` type - use proper types
- Use type inference where appropriate

### Component Guidelines

- Use functional components with hooks
- Keep components focused and reusable
- Extract logic into custom hooks when needed
- Use proper prop types/interfaces

### File Naming

- Components: `PascalCase.tsx` (e.g., `AdminPanel.tsx`)
- Utilities: `camelCase.ts` (e.g., `apiHelpers.ts`)
- Pages: `page.tsx` (Next.js convention)
- API routes: `route.ts` (Next.js convention)

## Making Changes

### Adding a New Feature

1. **Plan your feature**
   - Document what you're adding
   - Consider edge cases
   - Think about user experience

2. **Implement the feature**
   - Write clean, maintainable code
   - Add TypeScript types
   - Follow existing patterns

3. **Test your changes**
   - Test in development mode
   - Test edge cases
   - Verify no console errors

4. **Update documentation**
   - Update README if needed
   - Add API documentation if adding endpoints
   - Update comments in code

### Fixing a Bug

1. **Identify the bug**
   - Reproduce the issue
   - Understand the root cause
   - Check for similar issues

2. **Fix the bug**
   - Write a minimal fix
   - Don't introduce new bugs
   - Consider edge cases

3. **Test the fix**
   - Verify the bug is fixed
   - Test related functionality
   - Ensure no regressions

## Commit Messages

Use clear, descriptive commit messages:

```
feat: Add email notification for new submissions
fix: Resolve database connection timeout issue
docs: Update API documentation
style: Format code with Prettier
refactor: Simplify admin panel component
test: Add tests for contact form validation
chore: Update dependencies
```

## Pull Request Process

1. **Update your branch**
   ```bash
   git checkout main
   git pull upstream main
   git checkout your-branch
   git rebase main
   ```

2. **Test your changes**
   - Run `npm run build` to ensure no build errors
   - Run `npm run lint` to check for linting issues
   - Test all affected functionality

3. **Create Pull Request**
   - Provide a clear title and description
   - Reference any related issues
   - Include screenshots if UI changes
   - List what you changed and why

4. **Respond to feedback**
   - Address review comments
   - Make requested changes
   - Keep the discussion constructive

## Code Review Guidelines

### For Reviewers

- Be constructive and respectful
- Focus on code quality and functionality
- Ask questions if something is unclear
- Approve when satisfied

### For Authors

- Respond to all comments
- Make requested changes
- Explain your decisions if needed
- Be open to feedback

## Testing

### Manual Testing Checklist

- [ ] Feature works as expected
- [ ] No console errors
- [ ] Responsive design works
- [ ] Works in different browsers
- [ ] No TypeScript errors
- [ ] Database operations work correctly
- [ ] Email functionality works (if applicable)

### Testing Different Scenarios

- Test with valid data
- Test with invalid data
- Test edge cases
- Test error handling
- Test loading states

## Project Structure

When adding new code, follow the existing structure:

```
src/
├── app/              # Next.js pages and API routes
├── components/       # React components
│   ├── admin/       # Admin-specific components
│   ├── layout/      # Layout components
│   ├── shares/      # Shared page sections
│   ├── ui/          # Reusable UI components
│   └── views/       # Page view components
├── lib/             # Utility libraries
└── styles/          # Global styles
```

## Database Changes

If you need to modify the database schema:

1. **Create a migration script**
   - Add to `sql-init.sql` or create new migration file
   - Document the changes

2. **Update TypeScript types**
   - Update interfaces/types to match schema
   - Update API routes if needed

3. **Test thoroughly**
   - Test with existing data
   - Test migration on clean database
   - Verify backward compatibility

## API Changes

When modifying API endpoints:

1. **Update API documentation**
   - Document new endpoints
   - Update request/response examples
   - Note breaking changes

2. **Maintain backward compatibility**
   - Consider versioning if needed
   - Don't break existing clients

3. **Add error handling**
   - Handle all error cases
   - Return appropriate status codes
   - Provide helpful error messages

## Sanity CMS Changes

When modifying Sanity schemas:

1. **Update schema files**
   - Modify schema in `sanity/` directory
   - Register in `sanity/schema.ts`

2. **Update components**
   - Update components that use the schema
   - Handle new/removed fields

3. **Test in Sanity Studio**
   - Verify schema works in Studio
   - Test content creation/editing

## Questions?

- Check existing documentation
- Review similar code in the project
- Ask in pull request comments
- Open a discussion issue

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help others learn and grow

Thank you for contributing! 🎉


