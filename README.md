# daily - Daily Planning App

A local-first Next.js application for managing daily work planning, tasks, meetings, and time tracking.

## Features

- **Daily Planning**: Create and manage daily work plans with task tracking
- **Task Management**: Create, edit, and track tasks with status indicators (Todo, In Progress, Blocked, Done)
- **Time Tracking**: Log time spent on tasks with quick-add buttons (+15m, +30m, +1h)
- **Meetings**: Track daily meetings with done/undone status
- **Comments**: Add updates and notes to tasks
- **Rollover**: Import pending tasks from the previous workday
- **Slack Export**: Copy planning as formatted text for Slack

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + Shadcn UI
- **Database**: SQLite via Prisma ORM
- **Icons**: Lucide React
- **Testing**: Jest + React Testing Library

## Getting Started

### Option 1: Docker (Recommended)

The easiest way to run the app:

```bash
# Build and start the container
docker compose up -d

# View logs
docker compose logs -f

# Stop the container
docker compose down
```

Open [http://localhost:3000](http://localhost:3000)

Data is persisted in a Docker volume (`daily-planning-data`).

### Option 2: Local Development

#### Prerequisites

- Node.js 18+
- npm

#### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd daily-planning
```

2. Install dependencies:

```bash
npm install
```

3. Set up the database:

```bash
cp .env.example .env
npm run db:migrate
```

4. Start the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Scripts

| Command                 | Description               |
| ----------------------- | ------------------------- |
| `npm run dev`           | Start development server  |
| `npm run build`         | Build for production      |
| `npm run start`         | Start production server   |
| `npm run lint`          | Run ESLint                |
| `npm test`              | Run tests                 |
| `npm run test:watch`    | Run tests in watch mode   |
| `npm run test:coverage` | Run tests with coverage   |
| `npm run format`        | Format code with Prettier |
| `npm run db:migrate`    | Run database migrations   |
| `npm run db:generate`   | Generate Prisma client    |
| `npm run db:studio`     | Open Prisma Studio        |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home (redirects to today)
│   └── planning/[date]/    # Planning view for date
├── components/
│   ├── ui/                 # Shadcn UI components
│   ├── layout/             # Layout components
│   ├── planning/           # Planning view components
│   ├── task/               # Task-related components
│   ├── meeting/            # Meeting components
│   └── export/             # Export components
├── lib/
│   ├── prisma.ts           # Prisma client singleton
│   ├── utils.ts            # Utility functions
│   └── slack-export.ts     # Slack export formatter
├── services/               # Business logic layer
├── repositories/           # Data access layer
├── actions/                # Server Actions
└── types/                  # TypeScript interfaces
prisma/
├── schema.prisma           # Database schema
└── migrations/             # Migration files
```

## Keyboard Shortcuts

| Shortcut           | Action               |
| ------------------ | -------------------- |
| `Cmd/Ctrl + Enter` | Save task or comment |

## Database Schema

The app uses SQLite with the following models:

- **DailyPlanning**: Root entity for a day's planning
- **Task**: Tasks with status, category, time tracking, and comments
- **TaskComment**: Updates/notes on tasks
- **Meeting**: Daily meetings with done status

## Testing

Run the test suite:

```bash
npm test
```

Tests are located in `__tests__` folders adjacent to source files.

## License

MIT
