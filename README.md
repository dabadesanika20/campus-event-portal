# 🎓 Campus Event Registration Portal

A full-stack web application for managing college campus events with a **Student Module** and **Admin Module**.

**Tech Stack:** HTML · CSS · JavaScript · Node.js · Express.js · MongoDB · Mongoose

---

## 📁 Project Structure

```
campus-event-portal/
├── backend/
│   ├── config/db.js              MongoDB connection
│   ├── controllers/              Business logic
│   ├── middleware/               JWT auth & role guards
│   ├── models/                   Mongoose schemas
│   ├── routes/                   API route definitions
│   ├── seed.js                   Database seeder
│   ├── server.js                 Express entry point
│   └── .env                      Environment variables
└── frontend/
    ├── index.html                Landing page
    ├── register.html             Student registration
    ├── login.html                Student login
    ├── student-dashboard.html    Browse & register for events
    ├── my-events.html            Student's registered events
    ├── admin-login.html          Admin login
    ├── admin-dashboard.html      Full admin panel
    └── assets/
        ├── css/style.css         Global theme
        └── js/api.js             API fetch wrapper
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally on port 27017  
  *(or update MONGO_URI in `.env` with your Atlas connection string)*

### 1. Install backend dependencies
```bash
cd backend
npm install
```

### 2. Configure environment
Edit `backend/.env`:
```
MONGO_URI=mongodb://localhost:27017/campusevents
JWT_SECRET=your_secret_key_here
PORT=5000
```

### 3. Seed the database (creates admin + 6 sample events)
```bash
cd backend
npm run seed
```
Admin credentials after seeding:
- **Email:** `admin@campus.edu`
- **Password:** `admin123`

### 4. Start the backend server
```bash
cd backend
npm run dev      # development (nodemon)
# or
npm start        # production
```

### 5. Open the frontend
Open `frontend/index.html` in your browser.  
Using VS Code? Right-click `index.html` → **Open with Live Server**.

---

## 🔑 Credentials

| Role    | Email                | Password  |
|---------|----------------------|-----------|
| Admin   | admin@campus.edu     | admin123  |
| Student | register a new account | —       |

---

## 📡 API Endpoints

| Method | Endpoint                           | Access  | Description                     |
|--------|------------------------------------|---------|---------------------------------|
| POST   | /api/auth/register                 | Public  | Register student                |
| POST   | /api/auth/login                    | Public  | Student login                   |
| POST   | /api/auth/admin/login              | Public  | Admin login                     |
| GET    | /api/events                        | Public  | Get all events                  |
| GET    | /api/events/:id                    | Public  | Get event by ID                 |
| POST   | /api/events                        | Admin   | Create event                    |
| PUT    | /api/events/:id                    | Admin   | Update event                    |
| DELETE | /api/events/:id                    | Admin   | Delete event                    |
| POST   | /api/registrations/:eventId        | Student | Register for event              |
| DELETE | /api/registrations/:eventId        | Student | Cancel registration             |
| GET    | /api/registrations/my              | Student | Get my registrations            |
| GET    | /api/registrations/all             | Admin   | Get all registrations           |
| GET    | /api/registrations/event/:eventId  | Admin   | Get registrations for an event  |
| PUT    | /api/registrations/:id/status      | Admin   | Update participant status       |

---

## ✨ Features

**Student Module**
- Register & login with form validation
- Browse all upcoming events with search + category filters
- View event details with seat availability indicator
- Register / cancel registration in one click
- Personal event dashboard with stats

**Admin Module**
- Secure admin login (separate from student login)
- Dashboard with stats overview
- Full CRUD for events (modal form)
- View all registrations with event filter
- Participant management (confirm/cancel per participant)

---

## 🎨 Theme
- Navy + Gold color scheme
- Poppins (headings) + Inter (body) fonts
- Glassmorphism cards, animated hover effects
- Mobile-responsive layout
