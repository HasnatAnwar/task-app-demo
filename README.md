# TeamFlow — Frontend

React + Vite + Tailwind CSS frontend for the Team Task Manager assessment.

## Tech Stack

- **React 18** — component library
- **React Router v6** — client-side routing
- **Vite** — build tool / dev server
- **Tailwind CSS** — utility-first styling
- **Axios** — HTTP client (session cookies + CSRF)
- **react-hot-toast** — notifications
- **date-fns** — date formatting

## Project Structure

```
src/
├── components/
│   ├── auth/           # LoginForm, RegisterForm, AuthLayout
│   ├── layout/         # AppLayout, Sidebar, TopBar
│   ├── teams/          # TeamCard, TeamForm
│   ├── members/        # MemberList, AddMemberForm
│   ├── tasks/          # TaskCard, TaskForm, TaskFilters
│   └── ui/             # Modal, Spinner, EmptyState, StatusBadge …
├── context/
│   └── AuthContext.jsx # Global auth state (login, logout, register)
├── hooks/
│   └── useData.js      # useTeams, useMembers, useTasks
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── DashboardPage.jsx
│   ├── TeamsPage.jsx
│   ├── TeamDetailPage.jsx
│   └── TasksPage.jsx
├── utils/
│   └── api.js          # Axios instance with CSRF + cookie config
└── styles/
    └── index.css       # Tailwind base + custom component classes
```

## Setup

### Prerequisites

- Node.js ≥ 18
- Django backend running on `http://localhost:8000`

### Install & Run

```bash
# Install dependencies
npm install

# Start dev server (proxies /api → localhost:8000)
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
# Outputs to dist/
```

## API Integration Notes

### Session Authentication

The Axios instance (`src/utils/api.js`) is configured with:

```js
withCredentials: true   // sends session cookie automatically
```

And attaches Django's `csrftoken` cookie as `X-CSRFToken` on all mutating requests (POST, PUT, PATCH, DELETE).

### `/auth/me/` Endpoint

`AuthContext` calls `GET /api/auth/me/` on mount to check whether the session cookie is still valid. **You must expose this endpoint in Django** that returns the current logged-in user:

```python
# views.py
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    return Response({
        'id': request.user.id,
        'username': request.user.username,
        'email': request.user.email,
    })
```

```python
# urls.py
path('api/auth/me/', views.me),
```

### Vite Proxy

In development, all `/api` requests are proxied to `http://localhost:8000` (configured in `vite.config.js`). No CORS issues in development.

## Features

| Feature | Location |
|---|---|
| Register / Login / Logout | `pages/LoginPage`, `pages/RegisterPage`, `TopBar` |
| Dashboard with stats | `pages/DashboardPage` |
| Team CRUD | `pages/TeamsPage`, `components/teams/` |
| Team detail + members | `pages/TeamDetailPage` |
| Add / remove members | `components/members/` |
| Task CRUD with modal | `pages/TasksPage`, `components/tasks/TaskForm` |
| Filter tasks by team / assignee | `components/tasks/TaskFilters` |
| Client-side search | `pages/TasksPage` |
| Protected routes | `App.jsx` — `ProtectedRoute` / `GuestRoute` |
| Due date + overdue highlight | `TaskCard` |
| Role-based UI (owner actions) | `TeamCard`, `TeamDetailPage` |
