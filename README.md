# Time Global Academy

The React JavaScript frontend and Express API run independently. MongoDB stores admissions, demo bookings, contact messages, newsletter subscriptions, accounts, and sessions.

## Run locally

Use Node.js 22.12 or later, npm, and a running MongoDB server. Install and run each project from its own folder.

In a PowerShell terminal opened at the project root, set up the backend.

```powershell
cd backend
npm.cmd ci
Copy-Item .env.example .env
```

Set `MONGODB_URI` in `backend/.env` to your local MongoDB or Atlas connection string. The example uses `mongodb://127.0.0.1:27017`. Then start the backend from the same terminal.

```powershell
npm.cmd run dev
```

In a second PowerShell terminal opened at the project root, set up and start the frontend.

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

The frontend opens at http://localhost:5173. Check the API and database connection at http://localhost:4000/api/health. Vite proxies requests under `/api` to Express on port 4000. If you change the backend port, set `ACADEMY_API_TARGET` to the matching origin before starting Vite. If you change the frontend port, update `FRONTEND_ORIGIN` in the backend environment.

## Production build

Run `npm.cmd run build` from `frontend/`. Serve `frontend/dist` with all site routes falling back to `index.html`. Route `/api/*` to the Express process and start that process with `npm.cmd run start` from `backend/`. Set `FRONTEND_ORIGIN` to the HTTPS site origin, `NODE_ENV` to `production`, and `TRUST_PROXY` to the number of trusted reverse-proxy hops if applicable. The default frontend configuration assumes same-origin API routing.

Google login uses `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_REDIRECT_URI`. Register the public `/api/auth/google/callback` URL with Google. Configure `SMTP_URL` and `MAIL_FROM` to send email verification codes and password reset links. Without SMTP, email/password registration and sign-in work immediately.

The public course and article content reflects the supplied reference. MongoDB collections `enrollment_requests`, `demo_requests`, `contact_requests`, and `newsletter` hold new submissions for staff to review. The WhatsApp number, email address, and social destinations are copied from the reference. Its public privacy and terms URLs display a 404.
