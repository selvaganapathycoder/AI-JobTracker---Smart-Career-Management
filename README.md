AI Job Tracker – Smart Career Management

🔗 Live Demo
https://ai-job-tracker-smart-career-management-bubiqy1db.vercel.app

Overview

AI Job Tracker is a modern frontend application that helps job seekers organize job applications, track progress, and understand performance through analytics.

The project is built with a real-world SaaS mindset, focusing on clean UI, structured state management, and scalable frontend architecture.

What Problem It Solves

Job seekers often:

Apply to many jobs across platforms

Lose track of application statuses

Don’t know how well their applications are performing

This app provides:

A clear application pipeline

Persistent tracking

Visual insights to make better career decisions

Key Features

📌 Add, update, and delete job applications

🔄 Application status pipeline:

Saved → Applied → Interview → Offer → Rejected


💾 Persistent data using LocalStorage

📊 Analytics dashboard with KPIs and charts

🎨 Clean, responsive, SaaS-style UI

✨ Smooth micro-interactions and animations

Tech Stack

React + TypeScript

Vite

Tailwind CSS

React Router

Recharts

Framer Motion

LocalStorage (mock backend)

Vercel (deployment)

Project Structure
src/
├── components/   # Reusable UI components
├── pages/        # Route-based pages
├── hooks/        # Business logic & state handling
├── services/     # Data persistence layer
├── types/        # Shared TypeScript models


Designed to mirror real production frontend applications.

How It Works

User adds or updates a job application

Business logic is handled via custom hooks

State is synced with LocalStorage (simulated backend)

Analytics are derived from stored data

UI updates automatically with charts and KPIs

No hardcoded metrics. Everything is data-driven.

Why Frontend-Only?

This project is intentionally frontend-focused to demonstrate:

Strong React fundamentals

State and business logic handling

Product-level UI and UX thinking

The architecture is API-ready, making backend integration straightforward in the future.

Run Locally
npm install
npm run dev

Author

Selvaganapathy
Frontend Developer (React)

🔗 Live Demo
https://ai-job-tracker-smart-career-management-bubiqy1db.vercel.app

