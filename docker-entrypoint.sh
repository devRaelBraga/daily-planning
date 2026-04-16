#!/bin/sh
set -e

# Run Prisma migrations
npx prisma migrate deploy --config ./prisma.config.ts

# Start the application
exec node server.js
