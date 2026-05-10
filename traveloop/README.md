# Traveloop – Personalized Travel Planning Made Easy 🌍✈️

Welcome to Traveloop! This project is a modern, premium-quality full-stack travel planning web application built with a startup-grade UI and robust backend architecture.

## Tech Stack
- **Frontend**: React, Vite, TypeScript, Tailwind CSS v4, Framer Motion, React Router, Recharts.
- **Backend**: Node.js, Express.js, Prisma ORM, MySQL, JWT Auth.

## Project Structure
- `frontend/`: Contains the React UI featuring an immersive glassmorphism design, interactive dashboard, stunning trip creation flow, and a drag-and-drop enabled itinerary builder.
- `backend/`: Node.js backend setup. Includes a comprehensive Prisma schema modeling Users, Trips, Itineraries, Activities, Notes, Budgets, and Packing Items.

## Features Implemented
- **Glassmorphism Design System**: Tailored colors and utility classes in `index.css`.
- **Dashboard**: Highly visual dashboard with animated stats and expense charts.
- **Create Trip Page**: Interactive form with live cover image preview and date pickers.
- **My Trips**: Grid view of trips with progress bars and dynamic badges.
- **Itinerary Builder**: Timeline UI for day-by-day activity planning with a beautiful layout.
- **Login/Auth UI**: Secure, immersive login screen with background blur.
- **Database Schema**: Fully normalized Prisma schema for the backend.

## Getting Started

### 1. Run the Frontend
```bash
cd frontend
npm install
npm run dev
```
Navigate to `http://localhost:5173` to see the beautiful UI.

### 2. Set up the Backend
```bash
cd backend
npm install
```
Configure your `DATABASE_URL` for MySQL in your `.env` or `prisma.config.ts`, then run:
```bash
npx prisma db push
npx prisma generate
```
