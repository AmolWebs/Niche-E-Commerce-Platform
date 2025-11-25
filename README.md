# Hyperlocal Service Marketplace (Urban Company Clone)

## Tech Stack
- **Frontend**: React (Vite)
- **Backend**: Node.js, Express, MongoDB
- **Authentication**: JWT, Bcrypt

## Setup Instructions

### Backend
1. Navigate to `backend` directory: `cd backend`
2. Install dependencies: `npm install`
3. Create `.env` file with:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/urban-company-clone
   JWT_SECRET=your_jwt_secret_key
   ```
4. Seed Database (Optional): `node seeder.js`
5. Start server: `npm run dev`

### Frontend
1. Navigate to `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`

## Features
- **User/Provider/Admin Roles**
- **Service Listing & Booking**
- **Booking History & Status Tracking**
- **Mock Payments**
- **Ratings & Reviews**
- **Admin Dashboard**

## API Endpoints
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/services` - List Services
- `POST /api/bookings` - Create Booking
- `GET /api/bookings/mybookings` - User Bookings
- `PUT /api/bookings/:id/pay` - Pay for Booking
- `POST /api/reviews` - Create Review
- `GET /api/admin/users` - Admin: List Users
- `GET /api/admin/bookings` - Admin: List Bookings
