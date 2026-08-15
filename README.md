# Simple Expense Tracker

Beginner-friendly Expense Tracker using HTML, CSS, JavaScript, Node.js and Express.
No React and no JSX.

## First time

```bash
cd backend
npm install
npm start
```

Then use VS Code Live Server to open `frontend/index.html`.

## Next time

Only start the backend:

```bash
cd backend
npm start
```

You do not need `npm install` every time.

## Data storage

Users and expenses are saved in `backend/data.json`.
Restarting the backend will NOT delete accounts or expenses.
You may need to log in again, but you will NOT need to sign up again.

## Features

- Signup
- Login
- Add expenses
- Categories
- Total expenses
- Delete expenses
- Logout
- Persistent JSON storage

This is intentionally a simple learning project. Passwords are stored as plain text; a production app should hash passwords and use proper authentication.
