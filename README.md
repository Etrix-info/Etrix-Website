# Digital Production Studio — Website & Admin

A full-service digital production studio website with a lightweight backend, built with Next.js 15, TypeScript, Tailwind CSS, and Prisma.

## Features

### Public Website
- **Homepage** with hero, services, portfolio, process, about, and contact sections
- **Animated waveform** SVG in the hero section
- **Scroll-triggered sliding animations** on all sections (respects `prefers-reduced-motion`)
- **Portfolio** dynamically loaded from the database via API
- **Contact form** wired to the API with real loading/error/success states
- **Fully responsive** — tested at 375px, 640px, 768px, 1024px, 1440px+

### Admin Panel (`/admin`)
- **Login** at `/admin/login` (email + password, JWT auth)
- **Leads management** at `/admin/leads` — view, filter by status/service type, expand for details
- **Projects management** at `/admin/projects` — create, edit, publish/unpublish portfolio entries

### API
- `POST /api/leads` — public, rate-limited (5/hr/IP), Zod-validated, input-sanitized
- `GET /api/projects` — public, returns published projects, supports `?category=` filter
- `POST /api/auth/login` — returns JWT in httpOnly cookie
- `GET /api/admin/leads` — protected, filterable
- `GET/POST/PATCH /api/admin/projects` — protected CRUD

### Security
- JWT auth with `jose` (Edge-compatible)
- Password hashing with `bcryptjs`
- Zod validation on all API inputs
- HTML tag stripping on user input
- Security headers (X-Frame-Options, X-Content-Type-Options, etc.)
- Rate limiting on the public leads endpoint
- CORS same-origin (Next.js default)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL via Prisma ORM |
| Auth | bcryptjs + jose JWT |
| Validation | Zod |
| Fonts | Sora, Plus Jakarta Sans (Google Fonts) |

---

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database (local, or a managed instance like [Neon](https://neon.tech) / [Supabase](https://supabase.com))

### 1. Clone and install

```bash
cd signal-works
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/signalworks?schema=public"
JWT_SECRET="your-jwt-secret-key-minimum-32-characters-long"
ADMIN_EMAIL="admin@yourstudio.com"
ADMIN_PASSWORD="your-secure-password"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### 3. Set up the database

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database (creates tables)
npx prisma db push

# Seed with admin user + demo portfolio projects
npx prisma db seed
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the public website.  
Open [http://localhost:3000/admin/login](http://localhost:3000/admin/login) — the admin panel.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx prisma studio` | Open Prisma database GUI |
| `npx prisma db push` | Push schema changes to database |
| `npx prisma db seed` | Run the seed script |

---

## Deploying to Vercel

### 1. Create a managed PostgreSQL database
Use [Neon](https://neon.tech) (recommended for Vercel) or [Supabase](https://supabase.com). Copy the connection string.

### 2. Deploy to Vercel
1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Set the **Root Directory** to `signal-works` (if it's a subdirectory)
4. Add these **Environment Variables** in Vercel project settings:
   - `DATABASE_URL` — your PostgreSQL connection string
   - `JWT_SECRET` — a secure random string (32+ chars)
   - `ADMIN_EMAIL` — your admin email
   - `ADMIN_PASSWORD` — your admin password
   - `NEXT_PUBLIC_SITE_URL` — your production URL (e.g., `https://yourdomain.com`)

### 3. After deploy, seed the database

```bash
# Run from your local machine, pointing to the production DB
DATABASE_URL="your-production-db-url" npx prisma db push
DATABASE_URL="your-production-db-url" npx prisma db seed
```

---

## Customizing

### Branding
- Replace `[Your Studio]` in `src/components/layout/Navbar.tsx` and `src/components/layout/Footer.tsx` with your studio name
- Update contact info in `src/components/sections/Contact.tsx` (email, phone)
- Update social links in `src/components/layout/Footer.tsx`
- Replace the favicon at `src/app/favicon.ico`

### Colors
Edit the CSS variables in `src/app/globals.css`:
```css
:root {
  --accent: #FF6B35;        /* Primary orange */
  --accent-secondary: #4FD1C5; /* Teal */
  --foreground: #1B2559;    /* Deep navy */
  /* ... */
}
```

### SEO
Update the metadata in `src/app/layout.tsx`.

---

## Project Structure

```
signal-works/
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Seed script (admin + demo projects)
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout (fonts, metadata)
│   │   ├── page.tsx         # Homepage
│   │   ├── globals.css      # Design system + animations
│   │   ├── admin/           # Admin pages (login, leads, projects)
│   │   └── api/             # API routes
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   ├── sections/        # Hero, Services, Portfolio, Process, About, Contact
│   │   └── ui/              # SlideIn animation wrapper
│   ├── hooks/               # useInView custom hook
│   ├── lib/                 # prisma, auth, rate-limit, validations
│   └── middleware.ts        # Auth + security headers
├── .env.example
└── README.md
```

---

## License

Private — all rights reserved.
