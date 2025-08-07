# Testing Documentation

This document describes the testing setup and available tests for the Task Management Application.

## Overview

The test suite includes integration tests for the core Task API functionality, using Vitest as the testing framework. Tests run against the real development database to ensure database schema compatibility and data integrity.

## Test Framework

- **Framework**: Vitest
- **Environment**: Node.js
- **Database**: Real development database (PostgreSQL via Neon)
- **Test Runner**: Vitest with TypeScript support

## Available Tests

### Task API Tests (`tests/task-api.test.ts`)

Tests the four core CRUD operations for tasks:

1. **GET /api/tasks** - Retrieve tasks for a project
   - ✅ Successfully retrieves tasks for a specific project
   - ✅ Returns empty array when no tasks exist for project

2. **POST /api/tasks** - Create new task
   - ✅ Successfully creates a new task with all required fields
   - ✅ Rejects task creation with missing required fields

3. **PATCH /api/tasks/:id** - Update existing task
   - ✅ Successfully updates an existing task
   - ✅ Returns 404 when updating non-existent task

4. **DELETE /api/tasks/:id** - Delete task
   - ✅ Successfully deletes an existing task
   - ✅ Returns 404 when deleting non-existent task

## Test Data Safety

**Important**: Tests are designed to never affect production data.

- All test data uses the prefix `TEST_TASK_` for task names
- Test projects use the prefix `TEST_` for project names
- Only test records (identified by these prefixes) are cleaned up after test execution
- Production data is never deleted or modified

## Setup and Installation

### Prerequisites

Ensure you have the required dependencies installed:

```bash
# Vitest and testing utilities are already installed
npm list vitest @vitest/ui supertest @types/supertest
```

### Environment Variables

Tests use the same environment variables as the development environment:
- `DATABASE_URL` - PostgreSQL connection string
- `NODE_ENV=test` - Set automatically when running tests

## Running Tests

### Run All Tests (Recommended)

```bash
npx vitest run
```

This command will:
1. Set `NODE_ENV=test`
2. Run all tests in the `tests/` directory
3. Show test results in English
4. Clean up test data automatically after completion

### Watch Mode (Development)

```bash
npx vitest
```

Runs tests in watch mode, re-running when files change.

### Test UI (Visual Interface)

```bash
npx vitest --ui
```

Opens a web-based UI for viewing and running tests.

## Test Output Example

Successful test run output:

```
✓ tests/task-api.test.ts (8)
  ✓ Task API Tests (8)
    ✓ GET /api/tasks (2)
      ✓ should retrieve tasks for a project successfully
      ✓ should return empty array when no tasks exist for project
    ✓ POST /api/tasks (2)
      ✓ should create a new task successfully
      ✓ should reject task creation with missing required fields
    ✓ PATCH /api/tasks/:id (2)
      ✓ should update an existing task successfully
      ✓ should return 404 when updating non-existent task
    ✓ DELETE /api/tasks/:id (2)
      ✓ should delete an existing task successfully
      ✓ should return 404 when deleting non-existent task

Test Files  1 passed (1)
Tests       8 passed (8)
```

## Troubleshooting

### Database Connection Issues

If tests fail with database connection errors:

1. Verify `DATABASE_URL` environment variable is set
2. Check that the development database is accessible
3. Ensure PostgreSQL service is running

### Test Data Cleanup Issues

If test cleanup fails:

1. Manually check for test records in the database:
   ```sql
   SELECT * FROM tasks WHERE name LIKE 'TEST_TASK_%';
   SELECT * FROM projects WHERE name LIKE 'TEST_%';
   ```

2. Manual cleanup if needed:
   ```sql
   DELETE FROM tasks WHERE name LIKE 'TEST_TASK_%';
   DELETE FROM projects WHERE name LIKE 'TEST_%';
   ```

### Authentication Issues

Tests use mocked authentication. If authentication-related errors occur:

1. Check that the test setup properly mocks the `req.user` object
2. Verify that protected routes are being tested with the mocked user

## Test Configuration

### Vitest Configuration (`vitest.config.ts`)

```typescript
export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    exclude: ['**/node_modules/**', '**/dist/**'],
    testTimeout: 10000,
    setupFiles: ['./tests/setup.ts'],
  },
  resolve: {
    alias: {
      '@': './client/src',
      '@shared': './shared',
    },
  },
})
```

### Test Setup (`tests/setup.ts`)

- Creates a test project before all tests
- Cleans up test data after all tests complete
- Provides common test constants and utilities

## Adding New Tests

To add new tests:

1. Create a new `.test.ts` file in the `tests/` directory
2. Use the `TEST_TASK_PREFIX` for any test data
3. Import test utilities from `./setup`
4. Follow the existing test patterns for consistency

Example:

```typescript
import { describe, it, expect } from 'vitest'
import { TEST_TASK_PREFIX } from './setup'

describe('New Feature Tests', () => {
  it('should test new functionality', async () => {
    // Your test here
  })
})
```

## Notes

- Tests run against the development database, not a separate test database
- All test data is clearly marked and safely cleaned up
- Tests validate both successful operations and error conditions
- Authentication is mocked for testing purposes
- Test execution is in English with clear, descriptive output