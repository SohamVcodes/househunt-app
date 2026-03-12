# 🏠 HouseHunt - Full Stack Rental Property Application

A complete rental property management platform with role-based access for Admins, Owners, and Renters.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Git

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/househunt-app.git
cd househunt-app

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment

**Server** – edit `server/.env`:
```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.mongodb.net/househunt
JWT_SECRET=your_super_secret_jwt_key_here
PORT=8000
CLIENT_URL=http://localhost:5173
```

**Client** – create `client/.env`:
```env
VITE_API_URL=http://localhost:8000
```

### 3. Seed Demo Data

```bash
cd server
node seed.js
```

### 4. Run Locally

Open two terminals:

```bash
# Terminal 1 – Backend
cd server
npm run dev
# → http://localhost:8000

# Terminal 2 – Frontend
cd client
npm run dev
# → http://localhost:5173
```

---

## 🔐 Demo Accounts

| Role   | Email                    | Password   |
|--------|--------------------------|------------|
| Admin  | admin@househunt.com      | admin123   |
| Owner  | owner@househunt.com      | owner123   |
| Renter | renter@househunt.com     | renter123  |

---

## 🏗 Architecture

```
HouseHunt/
├── server/                    # Node.js + Express backend
│   ├── config/connect.js      # MongoDB connection
│   ├── models/
│   │   ├── UserSchema.js      # User model (admin/owner/renter)
│   │   ├── PropertySchema.js  # Property listings
│   │   └── BookingSchema.js   # Booking requests
│   ├── controllers/
│   │   ├── userController.js  # Auth, browse, book
│   │   ├── ownerController.js # Property & booking management
│   │   └── adminController.js # Admin oversight
│   ├── middlewares/
│   │   └── authMiddleware.js  # JWT + role protection
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── ownerRoutes.js
│   │   └── adminRoutes.js
│   ├── uploads/               # Multer image storage
│   ├── seed.js                # Demo data seeder
│   └── server.js              # Express app entry
│
└── client/                    # React + Vite frontend
    └── src/
        ├── modules/
        │   ├── admin/         # Admin dashboard pages
        │   ├── common/        # Login, Register, Home
        │   └── user/
        │       ├── owner/     # Owner dashboard
        │       └── renter/    # Renter browse & book
        ├── components/        # Shared components
        ├── services/api.js    # Axios with JWT interceptor
        └── App.jsx            # Routes + auth guards
```

---

## 📡 API Reference

### User Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/user/register` | Register new user |
| POST | `/api/user/login` | Login |
| GET | `/api/user/properties` | Browse properties (with filters) |
| POST | `/api/user/book-property` | Send booking request |
| GET | `/api/user/my-bookings` | Get own bookings |

### Owner Endpoints (requires approved owner JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/owner/add-property` | Add property (multipart) |
| GET | `/api/owner/properties` | List own properties |
| PUT | `/api/owner/update-property/:id` | Edit property |
| DELETE | `/api/owner/delete-property/:id` | Delete property |
| GET | `/api/owner/bookings` | View incoming bookings |
| PUT | `/api/owner/update-booking-status/:id` | Approve/Reject booking |

### Admin Endpoints (requires admin JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/users` | All users |
| GET | `/api/admin/properties` | All properties |
| GET | `/api/admin/bookings` | All bookings |
| PUT | `/api/admin/approve-owner/:id` | Approve/revoke owner |

---

## 🌐 Deployment

### Backend → Render

1. Create account at [render.com](https://render.com)
2. New → Web Service → Connect GitHub repo
3. **Root Directory:** `server`
4. **Build Command:** `npm install`
5. **Start Command:** `node server.js`
6. **Environment Variables:**
   - `MONGO_URI` = your Atlas connection string
   - `JWT_SECRET` = strong secret key
   - `CLIENT_URL` = your Vercel frontend URL
   - `NODE_ENV` = production

### Frontend → Vercel

1. Create account at [vercel.com](https://vercel.com)
2. Import GitHub repo
3. **Root Directory:** `client`
4. **Framework:** Vite
5. **Build Command:** `npm run build`
6. **Output Directory:** `dist`
7. **Environment Variables:**
   - `VITE_API_URL` = your Render backend URL

### Database → MongoDB Atlas

1. Create free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create database user
3. Whitelist IP: `0.0.0.0/0` (allow all for deployment)
4. Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/househunt`

---

## ✨ Features

### Admin
- Dashboard with platform statistics
- Approve/revoke owner accounts
- View all users, properties, and bookings

### Owner (Landlord)
- Add properties with images, amenities, pricing
- Edit and delete listings
- Approve or reject renter booking requests

### Renter (Tenant)
- Browse available properties with filters (location, type, price)
- Send booking requests with personal message
- Track booking status (pending/approved/rejected)

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Bootstrap 5, MUI |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| File Upload | Multer |
| HTTP Client | Axios |
| Routing | React Router v6 |

---

## 📝 GitHub Setup

```bash
cd HouseHunt
git init
git add .
git commit -m "HouseHunt Full Stack Project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/househunt-app.git
git push -u origin main
```

---

## 🐛 Troubleshooting

**MongoDB connection error:** Check MONGO_URI in server/.env, ensure Atlas IP whitelist includes your IP.

**JWT errors:** Ensure JWT_SECRET is the same in .env and not changed between requests.

**Images not loading:** Check `/uploads` folder exists and server serves static files.

**CORS errors:** Set `CLIENT_URL` in server/.env to match your frontend URL exactly.

---

Built with ❤️ using React + Node.js + MongoDB
