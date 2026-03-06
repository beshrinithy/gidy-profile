# Gidy Profile Page Replica - Full-Stack Challenge

This project is a high-fidelity, full-stack replica of the Gidy.ai Profile Page, built to demonstrate end-to-end development capabilities from database design to pixel-perfect UI implementation.

## Tech Stack

The application is built using a modern, scalable architecture:

- **Frontend:** Next.js 15 (App Router), React, Tailwind CSS, TypeScript
- **Backend:** Next.js API Routes (RESTful API)
- **Database:** PostgreSQL (Neon Serverless)
- **ORM:** Prisma
- **AI Integration:** OpenAI API

## Setup Instructions

Follow these steps to run the project locally:

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your database and OpenAI keys:

   ```env
   DATABASE_URL="postgresql://user:password@host:port/db_name?sslmode=require"
   OPENAI_API_KEY="your-openai-api-key"
   ```

3. **Push the Database Schema:**
   Sync the Prisma schema with your PostgreSQL database:

   ```bash
   npx prisma db push
   ```

4. **Seed the Database (Optional):**
   Populate the database with initial profile data so the UI isn't empty:

   ```bash
   npx ts-node --compiler-options "{\"module\":\"CommonJS\"}" prisma/seed.ts
   ```

5. **Run the Development Server:**
   Start the Next.js server:

   ```bash
   npm run dev
   ```

6. **View the Application:**
   Open your browser and navigate to exactly: `http://localhost:3000/profile`

---
## Project Overview

This project is a full-stack replica of the Gidy.ai Profile Page built as part of a technical challenge.  
It demonstrates how a modern web application can integrate a responsive frontend, RESTful backend APIs, and a relational database to manage complex profile data such as skills, experience, education, and certifications.

The goal was to reproduce the original UI while implementing real data persistence and adding innovative features that enhance the user experience.

## Core Features

- Profile page UI replicated from Gidy.ai
- Data fetched from a PostgreSQL database using Prisma
- Fully editable profile via a modal-based edit interface
- Editable sections for:
  - Basic profile information
  - Skills
  - Experience
  - Education
  - Certifications
- Persistent data updates through REST API endpoints
- Responsive layout for desktop and mobile
- Dark mode support

## Innovation Features (The "Edge")

To go above and beyond a standard CRUD application, I implemented two robust "Edge" innovations that add genuine product value:

### 1. Real-time Skill Endorsement System

**Feature:** Users can click a "Star" icon on any skill to endorse it. The count increments immediately in the UI and persists directly to the database via a dedicated API endpoint (`POST /api/skills/{id}/endorse`).
**Why I chose this:** A profile shouldn't just be static text. By allowing peer endorsements, it transforms a standard list of skills into an interactive, community-driven credential system. It adds credibility to the user and gamifies the profile experience.

### 2. AI-Powered Professional Bio Generator

**Feature:** Inside the "Edit Profile" modal, users can click "✨ Generate Bio with AI". The system securely calls OpenAI via the backend API, utilizing the user's existing Name, Title, Skills, and Career Vision to instantly write a polished, professional summary.
**Why I chose this:** Writing a compelling professional bio is notoriously difficult for most users and slows down profile completion rates. By leveraging AI to remove this friction, the application helps users onboard faster and elevates the overall quality of profiles on the platform.

---

### Key Capabilities Included

- **Pixel-perfect UI:** Matches the provided Gidy.ai screenshots, including nested layouts (Career vision, Experience, Education) and fully functioning dropdowns.
- **RESTful API:** Robust `GET` and `PUT` endpoints to handle fetching and safely updating deeply nested array relations.
- **Dark Mode:** A flawless dark theme implemented using Tailwind `dark:` variants across all components.
- **Production Ready:** Implements distinct loading states, missing avatar fallbacks, and strict TypeScript compliance.
