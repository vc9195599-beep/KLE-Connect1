# KLE Connect — Campus Events & Placement Platform

## 1. Project Overview
KLE Connect is a secure, multi-college platform connecting students and authorised staff across KLE participating colleges for technical and cultural event discovery, event registrations, and placement opportunities.

## 2. Stage 1 — Project Infrastructure & File Structure
This project follows the approved modular architecture:
- `/src/components/`: Modular UI components (StudentDashboard, ProfessorDashboard, PrincipalDashboard, MainAdminDashboard, IntroductionCarousel, Navbar, Footer)
- `/src/services/`: Repository interfaces and mock data adapters (`repository.ts`)
- `/src/utils/`: Centralised logging (`logger.ts`) and error handling (`errorHandler.ts`)
- `/src/types.ts`: Strongly typed domain definitions
- `/public/assets/aistudio/`: Complete requirements documentation set (PRD, TRS, Database Design, File Structure, Architecture, Workflows, Frontend Design Reference)

## 3. Setup and Run Instructions
1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.
3. **Run Type Check / Tests:**
   ```bash
   npm run lint
   ```
4. **Build for Production:**
   ```bash
   npm run build
   ```

## 4. Database & Backend Note (Stage 1 Compliance)
In accordance with Stage 1 rules, the production database connection is postponed. All operations are handled via robust repository interfaces and simulated mock data with in-memory state persistence.
