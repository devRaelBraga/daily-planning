# SPECS.md: daily-planning (app name shown: `daily`)

## 1. Project Overview

A local-first Next.js application designed to manage daily work planning, task execution, meeting logs, and time tracking. The goal is to provide a historical log of "Daily Plannings" while tracking task-level granularity (status, comments, and time spent).

## 2. Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS + Shadcn UI
- **Database:** SQLite (via Prisma ORM)
- **Icons:** Lucide React
- **Auth**: not needed

## 3. Core Features

### A. Dashboard & Navigation

- **Two-Column Layout**:
  - **Left Sidebar**: A scrollable vertical list or calendar picker to navigate past "Daily Plannings".
  - **Right Main Area**: The detail view for the selected date.
- **Today’s View**: If no entry exists for the current date, show a prominent "Start Today's Planning" button.

### B. Daily Planning & Rollover

- **Creation**: Ability to create a new record for the current day.
- **Rollover Support**: When creating a new day, offer a button to "Import Pending Tasks" which copies all `IN_PROGRESS`, `TODO`, and `BLOCKED` tasks from the previous workday.

### C. Task & Meeting Management

- **Task Cards**:
  - **Collapsed**: Show Title, Status (badge), Category, and Time Spent.
  - **Expanded**: Show Description and the Comment/Update thread.
  - **Inline Editing**: Clicking on a title or time should allow instant editing.
- **Meetings Section**:
  - A dedicated "Meetings of the Day" window/card.
  - Simple list with check-boxes to toggle `DONE/UNDONE` status.

### D. Export to Slack (Feature)

A "Copy to Slack" button that generates a formatted string and copies it to the clipboard. Logic:

- Group tasks by **Category** (e.g., BFF, Keystore).
- Map Status to Slack Emojis:
  - `DONE` -> `:white_check_mark:`
  - `IN_PROGRESS` -> `:loading:` (or custom pulsing emoji)
  - `BLOCKED` -> `:x:`
- Separate `BLOCKED` tasks into an "**On Hold:**" section.
- List all Meetings with their times.

---

## 4. UI/UX Requirements

- **Visual Status Indicators**:
  - `IN_PROGRESS`: Use a pulsing animation or icon.
  - `BLOCKED`: Use high-contrast red styling.
- **Time Tracking**: Provide "Quick Add" buttons (+15m, +30m, +1h) inside the task card.
- **Keyboard Shortcuts**: `Cmd/Ctrl + Enter` to save a task or comment quickly.
