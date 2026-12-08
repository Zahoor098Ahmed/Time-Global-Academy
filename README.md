# Time Global Academy

The React JavaScript frontend and Express API run independently. MongoDB stores admissions, demo bookings, contact messages, newsletter subscriptions, accounts, and sessions.

## Run locally

Use Node.js 22.12 or later, npm, and access to the MongoDB Atlas cluster. Install and run each project from its own folder.

In a PowerShell terminal opened at the project root, set up the backend.

```powershell
cd backend
npm.cmd ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Set `MONGODB_URI` in `backend/.env` to your Atlas connection string and `MONGODB_DATABASE` to the academy database name. Then start the backend from the same terminal.

```powershell
npm.cmd run dev
```

In a second PowerShell terminal opened at the project root, set up and start the frontend.

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

The frontend opens at http://localhost:5173. Check the API and database connection at http://localhost:4001/api/health. Vite proxies requests under `/api` to Express on port 4001. If you change the backend port, set `ACADEMY_API_TARGET` to the matching origin before starting Vite. If you change the frontend port, update `FRONTEND_ORIGIN` in the backend environment.

## Admin panel

MongoDB receives the existing website content on the API's first startup. Later starts preserve saved content and publishing states. The public site reads published records through `/api/content`. Express caches the public snapshot for up to 60 seconds per process, while the browser reuses a tab-local snapshot across navigation and quick reloads. An admin save clears the server cache and refreshes open tabs on the same browser origin. Authentication, account and submission data use their existing access controls and do not enter the public cache.

Students and parents can register at `/register` and sign in at `/login`. Admin accounts are provisioned from the trusted backend terminal and sign in at `/admin/login`. With SMTP configured, the user can set their initial password through the verification-code recovery flow. Alternatively, set `ACADEMY_NEW_PASSWORD` securely in that terminal before running the account command.

```powershell
npm.cmd run account:create -- admin@example.com "Academy Admin"
npm.cmd run admin:grant -- admin@example.com
```

Use the intended account email. Sign in and visit `/admin`. Admins can publish or unpublish courses, articles, events, projects, testimonials, quiz questions and FAQs. Site settings, editable page text and page images also live here. The overview and inboxes show submissions, subscriptions and accounts. Enrolment, demo and contact submissions have review statuses. Under Enrolments, staff can record progress, fees paid and exam marks. Students and parents see their own enrolments in `/account`; parents manage their child profiles in `/account/children`. Fee records reflect staff entries.

## Production build

Build from the project root to generate the frontend for `https://timeglobalacademy.com`.

```powershell
cd frontend
npm.cmd run build
```

The build pre-renders public routes and writes `sitemap.xml`, `robots.txt`, and canonical URLs for the academy domain. Set `CMS_API_URL` to the live API base (for example, `https://timeglobalacademy.com/api`) before building to pre-render the current published data and include its course and article URLs in the sitemap. Override `SITE_URL` in the build environment if the public origin changes. For a staging build with `noindex` and no sitemap, set `SITE_URL=` in an untracked `frontend/.env.production.local` file and build again.

Serve `frontend/dist` so `/courses` resolves to `courses/index.html`, and apply the same rule to other clean URLs. For newly published course or article slugs without a generated page yet, serve `catalog-shell.html` at the requested URL and rebuild to include them in the sitemap. Serve `404.html` with HTTP 404 for other unknown URLs. Remove any catch-all rewrite to the homepage so crawlers receive the correct page HTML. Route `/api/*` to Express and run `npm.cmd run start` from `backend/`. Set `FRONTEND_ORIGIN` to the HTTPS site origin, `NODE_ENV` to `production`, and `TRUST_PROXY` to the number of trusted reverse-proxy hops if applicable. The default frontend configuration assumes same-origin API routing.

### Google Search setup

1. Verify the deployed domain in Google Search Console. Submit `/sitemap.xml` in the Sitemaps report and use URL Inspection to check the homepage and course catalogue. [Google Search Console guide](https://developers.google.com/search/docs/monitor-debug/search-console-start/)
2. If the academy has an eligible physical location, verify its Google Business Profile and use the actual academy name, address, phone number, hours and public website. [Google local ranking guidance](https://support.google.com/business/answer/7091)
3. Monitor impressions and clicks for the academy name and relevant searches such as AI classes for kids in Karachi, kids coding classes, robotics classes, and online Python classes for teens. Google chooses rankings and indexing. [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

Google login uses `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_REDIRECT_URI`. Register the public `/api/auth/google/callback` URL with Google. Configure `SMTP_URL` and `MAIL_FROM` to deliver six-digit password recovery codes. Codes expire in 10 minutes, and the code and subsequent password reset grant can each be used once. Existing passwords and public member registration work independently of SMTP. Google sign-in is limited to existing accounts with a linked Google subject.

The existing course and article content from the supplied reference is included as MongoDB seed data. MongoDB collections `enrollment_requests`, `demo_requests`, `contact_requests`, and `newsletter` hold new submissions for staff to review. The WhatsApp number, email address, and social destinations are copied from the reference. Social icons appear only for links to the academy's own profiles. The privacy policy (`/privacy`) and terms (`/terms`) are pages in `frontend/src/views`; set `privacyUrl` or `termsUrl` in Site settings to link the footer elsewhere.
