# TaskFlow Pro

A project management web app where a team can manage projects, organise tasks on a board, and see progress on a dashboard.

**Live demo:** _add your Vercel link here_

## Demo Login

| Email | Password |
|-------|----------|
| demo@taskflow.com | demo123 |

(There is also a "Use demo" button on the login page.)

## Features

- **Login** with form validation and mock authentication. Dashboard pages are protected until you log in.
- **Dashboard** with summary cards, a task progress donut chart, a project progress bar chart, upcoming deadlines and recent activity.
- **Projects**: add, edit, delete (with confirm), search by name, filter by status, empty state.
- **Task Board**: three columns (To Do, In Progress, Completed). Create, edit and delete tasks. Change status with drag and drop or the dropdown on each card.
- **Team**: member cards with avatar, role, assigned and completed task count. Search and add member.
- **Settings**: edit display name, dark mode switch, reset to demo data.
- Notifications dropdown and profile menu in the top bar.
- Light / dark mode, toast messages for every action, responsive layout with a slide-in sidebar on mobile.
- All data is saved in **localStorage**, so it stays after a page refresh.

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- React Router
- Recharts (charts)
- @hello-pangea/dnd (drag and drop)
- react-hot-toast (notifications)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

To build for production:

```bash
npm run build
npm run preview
```

## Folder Structure

```
src/
  components/   reusable UI (Button, Modal, Badge, Avatar, FormField, Sidebar, Topbar, Layout...)
  context/      AppContext - global state + localStorage
  data/         seed data used the first time the app loads
  pages/        Login, Dashboard, Projects, Tasks, Team, Settings
```

## Implementation Notes

**State management:** all app data (user, projects, tasks, members, activity, theme) lives in one React Context (`AppContext`). Each piece of state uses a small custom hook `useStoredState` which works like `useState` but also writes the value to localStorage whenever it changes. Pages call functions like `addTask` or `moveTask` from the context, so the dashboard updates straight away when a task changes.

**Routing:** `ProtectedRoute` checks if a user is logged in and redirects to `/login` if not. All dashboard pages share one `Layout` (sidebar + top bar) using a nested route with `<Outlet />`.

**Challenges:**
- Making the sidebar work on mobile. It is fixed and slides in with a transform, with an overlay to close it.
- Dark mode with Tailwind v4 needed a custom variant (`@custom-variant dark`) so it is controlled by a class on `<html>`.

**Not done / could improve:**
- Authentication is mock only (no real backend).
- Project details page (optional) was not built.
- Tasks are not linked to a specific project yet.
- The JS bundle is large because of the chart library; could be split with lazy loading.

## Screenshots

| Desktop | Mobile |
|---------|--------|
| ![Dashboard](screenshots/dashboard-desktop.png) | ![Mobile](screenshots/dashboard-mobile.png) |
| ![Task board](screenshots/tasks-desktop.png) | ![Menu](screenshots/menu-mobile.png) |

![Dark mode](screenshots/dashboard-dark.png)
