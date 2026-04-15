# Notifications Service Agent Guidelines

## Scope

- This agent focuses exclusively on the **daily-planning** implementation.
- This is a Next.js fullstack app that:
  - Every day i can create a `daily planning`, like a `todo list`, but its not only that, it creates a tracking of past daily plannings and tracks finished, unfinished, started and blocked tasks.
  - In each tasks i can add comments like updates, and tell how much time i spent on that task
- Follow and update `SPECS.md` for implementing, do NOT change or update it, if it is not up to date, warn me.
- Maintain the `IMPLEMENTATION.md` for implementation details or specs updates.

## Language Rules

- All documentation must be written in English.
- All code must be written in English.
- All comments, commit messages, and technical notes must be written in English.

## TypeScript Rules

- All code MUST be written in **TypeScript**.
- Use the **strictest** TypeScript configuration (`strict: true`).
- Avoid `any` type; use `unknown` with type guards when necessary.
- Define explicit return types for all functions.
- Use interfaces for object shapes; use types for unions/intersections.
- Prefer `readonly` for immutable data structures.
- Use `as const` for literal types when appropriate.
- Export types separately from runtime code when possible.

## Code Organization

- Split code into multiple files for better readability.
- Group related functionality into modules.
- Keep files focused and under 200 lines when practical.
- Use barrel exports (`index.ts`) for public APIs.
- Separate concerns: routes, services, repositories, types.

## Architecture

### Database Requirements

- **Database:** SQLite
- **ORM:** Prisma v6
- Connect to `daily_plannings` database to persist plannings tracking.
- Use Prisma Client for type-safe database queries.
- Place Prisma schema at `prisma/schema.prisma`.
- Use Prisma migrations for schema changes (`npx prisma migrate dev`).
- Generate Prisma Client types (`npx prisma generate`).

### Authentication

- no authentication is needed, as it is only a local app

## Code Quality

- Keep implementations simple and easy to replace.
- Prefer small, testable units of code.
- Avoid premature optimization and over-engineering.

## Testing

- **Framework:** Jest
- **Requirement:** Unit tests for all services, routes, and utilities.
- Place tests in `__tests__/` folders adjacent to source files.
- Use `.test.ts` suffix for test files.
- Mock external dependencies.
- Document testing instructions in README.
- Create positive and **negative** tests.
- **Never hardcode real URLs or domains in tests.** Use fake/mock URLs like `https://api.example.com` or `https://mock.test` instead of real staging/production domains.

## Function Documentation

- Always add JSDoc to functions.
- Every function must include: purpose, parameters, return value, and possible errors.


## Observability

- Log key steps in flow.
- Ensure errors are actionable and include enough context for debugging.

## Security Basics

- Never hardcode secrets, tokens, or credentials.
- Use environment variables for sensitive configuration.
- Mask sensitive values in logs.

## Documentation

- Document architectural decisions and trade-offs.
- Keep examples minimal and realistic.
- Maintain up-to-date API documentation.
- **Always update `.env.example`** when adding, removing, or changing environment variables.
- **Always update `README.md`** when changing API endpoints, authentication, or authorization.
- Keep documentation in sync with code changes.

## Communication Style

- When answering requests, provide only the essential information needed to complete the task.
- Prefer concise, direct responses and avoid unnecessary detail unless explicitly requested.

## Formatting

- Always format files with Prettier before finishing changes.
- Keep Prettier as the default formatter for this repository.

## Return Assignment Rule

- Never place direct function calls as object property values in return objects.
- Always assign function results to variables first, then reference those variables in the return object.

## Fail-Fast Rule

- Validate and throw errors as early as possible, before evaluating unrelated values or executing additional logic.
- Prefer sequential guard clauses so each required field is checked only when needed.
