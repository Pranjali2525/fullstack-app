# ⚡ NovaCRM — Full Stack Web Application

A complete full-stack CRM application built with **React.js**, **Node.js**, **Express**, and **MongoDB**.

---

## 📸 Features

- 🔐 **Authentication** — Register & Login with JWT tokens
- 🛡️ **Protected Routes** — Dashboard only accessible after login
- 📊 **Dashboard** — Stats overview + Leads, Tasks, Team data
- ✅ **Form Validation** — Real-time error messages
- 🚪 **Logout** — Clears session securely
- 📱 **Responsive** — Works on desktop and mobile

---

## 🗂️ Project Structure

```
fullstack-app/
├── backend/                  # Node.js + Express API
│   ├── src/
│   │   ├── config/db.js      # MongoDB connection
│   │   ├── controllers/      # Business logic
│   │   ├── middleware/       # JWT auth guard
│   │   ├── models/User.js    # Mongoose schema
│   │   ├── routes/           # API routes
│   │   ├── server.js         # Express entry point
│   │   └── seed.js           # Demo user seeder
│   ├── .env.example
│   └── package.json
│
└── frontend/                 # React.js app
    ├── src/
    │   ├── context/          # Auth state (React Context)
    │   ├── components/       # ProtectedRoute
    │   ├── pages/            # Login, Register, Dashboard
    │   ├── App.js
    │   └── index.css         # Global styles
    ├── public/index.html
    ├── vercel.json
    └── package.json
```

---

## ⚙️ Local Setup

### Prerequisites
- Node.js v16+
- MongoDB (local) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

---

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/fullstack-app.git
cd fullstack-app
```

---

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/novacrm
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

Seed a demo user (optional):
```bash
node src/seed.js
# Demo credentials: demo@novacrm.com / demo123
```

Start the server:
```bash
npm run dev       # development (nodemon)
npm start         # production
```

Backend runs at: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

`.env` (default — matches the proxy in package.json):
```env
REACT_APP_API_URL=http://localhost:5000
```

Start the app:
```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🔌 API Endpoints

| Method | Endpoint                  | Access    | Description          |
|--------|---------------------------|-----------|----------------------|
| POST   | `/api/auth/register`      | Public    | Create account       |
| POST   | `/api/auth/login`         | Public    | Login & get token    |
| GET    | `/api/auth/me`            | Protected | Get current user     |
| GET    | `/api/dashboard/stats`    | Protected | Dashboard stats      |
| GET    | `/api/dashboard/leads`    | Protected | Leads list           |
| GET    | `/api/dashboard/tasks`    | Protected | Tasks list           |
| GET    | `/api/dashboard/users`    | Protected | Team members list    |

---

## 🚀 Deployment

### Frontend → Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Set **Root Directory** to `frontend`
4. Add Environment Variable: `REACT_APP_API_URL` = your backend URL
5. Deploy

### Backend → Render

1. Go to [render.com](https://render.com) → New Web Service → Connect repo
2. Set **Root Directory** to `backend`
3. **Build Command**: `npm install`
4. **Start Command**: `npm start`
5. Add environment variables: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`
6. Deploy

---

## 🛠️ Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | React.js, React Router v6, Axios |
| Styling   | Custom CSS (no frameworks) |
| Auth UI   | React Context + localStorage |
| Backend   | Node.js, Express.js     |
| Database  | MongoDB + Mongoose      |
| Auth API  | JWT + bcryptjs          |
| Alerts    | React Toastify          |

---

## 📋 Test Credentials

After running the seed script:
- **Email**: `demo@novacrm.com`
- **Password**: `demo123`

Or register a new account directly from the app.
