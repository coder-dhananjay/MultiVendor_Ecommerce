# Zopit E-Commerce (Multi-Vendor) - Full Stack Project

A complete multi-vendor e-commerce platform with customer, seller, and admin experiences. This repository contains both the frontend and backend codebases.

## Features

### Customer

- Product browsing, search, filters, and product details
- Cart and checkout flow
- Wishlist management
- Product reviews and ratings
- Order tracking and history
- Payments (COD/Razorpay integration on backend)
- Email notifications (SMTP)

### Seller

- Seller onboarding and account verification
- Seller dashboard
- Product listing and management
- Order management
- Revenue and reports

### Admin

- Admin dashboard overview
- Manage sellers
- Create and manage deals
- Create and manage coupons
- Manage home page categories

### Platform

- AI chat assistant endpoint (Gemini API)

## Tech Stack

### Frontend

- React 19 + TypeScript
- Vite
- Material UI (MUI)
- Tailwind CSS
- Redux Toolkit
- React Router
- Axios
- Formik + Yup
- Recharts
- React Slick

### Backend

- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt
- Nodemailer
- Razorpay + Stripe
- Google GenAI (Gemini)
- Express Validator
- Dotenv, CORS, Body-Parser

### Dev & Tooling

- ESLint
- TypeScript
- Vite
- PostCSS + Autoprefixer
- Dockerfile for backend

## Project Structure

- `frontend/` - React + Vite client
- `backend/` - Node/Express API server

## Setup (Local)

### 1) Backend

1. Go to backend directory  
   `cd backend`
2. Install dependencies  
   `npm install`
3. Create environment file  
   Copy `backend/.example-env` to `backend/.env` and fill values
4. Start server  
   `npm run dev`

Backend runs on: `http://localhost:8080`

### 2) Frontend

1. Go to frontend directory  
   `cd frontend`
2. Install dependencies  
   `npm install`
3. Start dev server  
   `npm run dev`

Frontend runs on the Vite dev URL shown in terminal (usually `http://localhost:5173`).

## Environment Variables (Backend)

These are required keys in `backend/.env`:

- `PORT`
- `MONGO_URI`
- `SECERET_KEY`
- `GEMINI_API_KEY`
- `EMAIL_HOST`
- `EMAIL_PORT`
- `EMAIL_USER`
- `EMAIL_PASS`
- `EMAIL_FROM`
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`

## Useful Scripts

### Backend

- `npm run dev` - start backend with nodemon
- `npm start` - start backend in production mode

### Frontend

- `npm run dev` - start Vite dev server
- `npm run build` - build production bundle
- `npm run preview` - preview production build
- `npm run lint` - lint frontend code

## Notes

- Make sure MongoDB is running locally (or update `MONGO_URI` to your hosted cluster).
- Fill real payment and email credentials before using payment or email features.

**Author:** Dhananjay Singh  
**Contact:** coderdhananjay111@gmail.com

---

If you want deployment steps (Vercel/Render/AWS), database seeding, or API docs added here, tell me and I'll expand this README.
