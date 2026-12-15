# ClinicEase

A full-stack clinic management and appointment booking platform. Patients can discover clinics (including nearby ones on a map), book a time slot, pay online, and chat with the clinic. Doctors manage their clinic, schedule, and bookings, while admins oversee the whole system through a statistics dashboard.

> Graduation project — Informatics Engineering (Software Engineering), Qasyoun Private University.

## Features

### Patients
- Browse and filter clinics by specialization, rating, and fee
- **Find clinics near me** using geolocation and an interactive map (Leaflet)
- View clinic details: photos, doctors, working hours, location, and reviews
- Book an available time slot and pay online with **Stripe Checkout**
- Track and cancel your own bookings
- Leave, edit, and delete reviews
- Real-time **chat** with the clinic and live **notifications**

### Doctors
- Manage their clinic profile and image gallery
- Create and manage time slots (overlapping slots are rejected)
- Approve or reject incoming bookings
- View reviews for their clinic
- Chat with patients

### Admins
- Dashboard with overall stats and per-specialization statistics
- Manage clinics, users (including blocking), bookings, and reviews
- Review ratings per clinic

### General
- Role-based access control (`user`, `doctor`, `admin`) on both API and UI routes
- JWT authentication via HTTP-only cookies, password reset by email
- **Arabic and English** interface (i18next, with RTL support)
- Dark mode

## Tech Stack

**Frontend**
- React 19 + Vite
- React Router, TanStack Query (React Query), React Hook Form
- styled-components, Recharts, React Leaflet
- i18next / react-i18next
- socket.io-client

**Backend**
- Node.js (v22) + Express
- MongoDB + Mongoose (with a `2dsphere` geospatial index)
- Socket.IO for chat and live updates
- Stripe (Checkout + webhooks)
- JWT, bcryptjs, Nodemailer
- Multer + Sharp for image upload and resizing

## Project Structure

```
Clinic-ease/
├── backend/
│   ├── app.js              # Express app, middleware, route mounting
│   ├── server.js           # HTTP server, DB connection, Socket.IO init
│   ├── socket.js           # Real-time chat events
│   ├── controllers/        # Auth, bookings, clinics, reviews, chat, ...
│   ├── models/             # User, Clinic, TimeSlot, Booking, Review, Conversation, ...
│   ├── routes/             # REST API routes
│   ├── utils/              # AppError, catchAsync, email, API features
│   └── public/img/         # Uploaded clinic and user images
└── frontend/
    ├── vite.config.js      # Dev server + proxy to the backend
    └── src/
        ├── pages/          # Public pages and dashboard pages
        ├── features/       # Feature modules (bookings, clinics, chat, reviews, ...)
        ├── services/       # API calls
        ├── context/        # Dark mode, language, socket
        ├── i18n/           # English / Arabic translations
        └── ui/             # Reusable UI components
```

## Getting Started

### Prerequisites

- Node.js 22+
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- A [Stripe](https://stripe.com/) account (test mode is fine) and the [Stripe CLI](https://stripe.com/docs/stripe-cli)
- An SMTP account for emails (e.g. [Mailtrap](https://mailtrap.io/) for development)

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd Clinic-ease
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create `backend/config.env`:

```env
NODE_ENV=development
PORT=8000

# MongoDB connection string
MONGO_URL=your_mongodb_connection_string

# Auth
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=90d
JWT_COOKIE_EXPIRES_IN=90

# Email (SMTP)
EMAIL_HOST=your_smtp_host
EMAIL_PORT=2525
EMAIL_USERNAME=your_smtp_username
EMAIL_PASSWORD=your_smtp_password

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

Start the API:

```bash
npm run dev
```

The server runs on `http://localhost:8000`.

### 3. Stripe webhook (local)

Bookings are created when Stripe confirms a payment, so the webhook must be forwarded to your local server:

```bash
stripe listen --forward-to localhost:8000/api/v1/stripe/webhook
```

Copy the `whsec_...` secret it prints into `STRIPE_WEBHOOK_SECRET`. Use Stripe's test card `4242 4242 4242 4242` to pay.

### 4. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173`. Requests to `/api` and `/socket.io` are proxied to the backend on port `8000` (see `vite.config.js`).

## Booking Flow

1. A doctor or admin publishes **time slots** for a clinic.
2. A patient picks a slot and is redirected to **Stripe Checkout**.
3. On `checkout.session.completed`, the webhook marks the slot as booked and creates the booking with status `unconfirmed`.
4. The doctor **approves** (`checked-in`) or **rejects** (`cancelled`) the booking.
5. Patients can cancel their own bookings until they are checked out.

## API Overview

All endpoints are prefixed with `/api/v1`.

| Resource | Base path | Notes |
| --- | --- | --- |
| Users & auth | `/users` | signup, login, logout, forgot/reset password, profile, admin user management |
| Clinics | `/clinics` | CRUD, top clinics, stats, geospatial search (`/clinics-within/...`, `/clinic-distances/...`) |
| Time slots | `/timeslots`, `/clinics/:id/timeslots` | doctor/admin create and manage |
| Bookings | `/bookings` | checkout session, my bookings, approve/reject, admin views |
| Reviews | `/reviews`, `/clinics/:id/reviews` | patient CRUD, admin moderation |
| Notifications | `/notifications` | list, unread count, mark read, delete |
| Chat | `/chats` | conversations and messages (live delivery over Socket.IO) |
| Stripe webhook | `/stripe/webhook` | payment confirmation |

## Scripts

| Location | Command | Description |
| --- | --- | --- |
| `backend` | `npm run dev` | Start the API with nodemon |
| `backend` | `npm start` | Start the API with Node |
| `backend` | `npm run start:prod` | Start in production mode |
| `frontend` | `npm run dev` | Start the Vite dev server |
| `frontend` | `npm run build` | Production build |
| `frontend` | `npm run lint` | Run ESLint |

## Author

**Mohammad Ibrahim** — Full-stack web developer, Damascus, Syria.

## License

ISC
