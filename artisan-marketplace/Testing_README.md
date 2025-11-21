# Testing Guide

Separate test setups for the backend and frontend.

## Overview

* Backend: Jest + Supertest
* Frontend: Vitest + React Testing Library
* Integration: Mock Service Worker (MSW)

## Installation

```bash
npm install --save-dev \
  jest ts-jest @types/jest supertest @types/supertest \
  vitest @testing-library/react @testing-library/jest-dom \
  @testing-library/user-event jsdom msw
```

## Test Commands

```bash
npm run test:all
npm run test:backend
npm run test:frontend
npm run test:frontend -- --watch
npm test -- --coverage
```

## Environment Setup

Create a `.env.test` file:

```env
NODE_ENV=test
DB_HOST=localhost
DB_PORT=5432
DB_NAME=artisan_marketplace_test
DB_USER=test_user
DB_PASSWORD=test_password
JWT_SECRET=test-secret-key
```

## Test Structure

```
server/
  __tests__/
    setup.js
    routes/
    middleware/

src/
  __tests__/
    setup.ts
    components/
    contexts/
    integration/

jest.config.js
vitest.config.ts
```

## What Is Tested

### Backend

* API route behavior
* Middleware
* Error handling
* Database mocking

### Frontend

* Component rendering
* User interactions
* Context and hooks
* Async UI updates
* API mocking with MSW

## Debugging

Run a specific file:

```bash
npm test -- path/to/testfile.test.ts
```

Run a specific test:

```bash
npm test -- -t "test name"
```

Verbose mode:

```bash
npm test -- --verbose
```