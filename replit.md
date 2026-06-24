# ConfForum - Conference Management System

## Overview
A React-based conference management system (frontend) supporting the full lifecycle of academic conferences: creation, paper submission, reviewer invitation, paper assignment, reviews, and proceedings generation.

## Tech Stack
- **Framework**: React 18 (Create React App)
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios (proxies to backend at port 3012)
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast

## Roles
- **Admin** (role === 1): Has a separate Admin Portal. Cannot log in through the main app.
- **Organizer**: Can create conferences, invite reviewers, assign papers, manage reviews.
- **Reviewer**: Can respond to invitations and submit reviews.
- **Author**: Can submit papers to approved conferences.

---

## Structure
- `src/pages/` — All pages (Admin, Auth, Author, Organizer, Reviewer, conference)
- `src/components/` — Reusable components (including `LoadingSpinner.js`)
- `src/routes/` — Route guards (adminAuth, userAuth, roleAuth)
- `src/context/Auth.js` — Auth context (exposes `[auth, setAuth, rolesLoaded, fetchRoles]`)
- `public/` — Static assets

## Running
- **Port**: 5000
- **Command**: `PORT=5000 HOST=0.0.0.0 DANGEROUSLY_DISABLE_HOST_CHECK=true npm start`
- **Workflow**: "Start application"
- **Backend proxy**: `http://localhost:3012`

---

## Key Design Decisions
- **Admin login blocked**: If an admin tries to log in via the main app, they see a message and link to the Admin Portal.
- **Create Conference is organizer-only**: Both the route and the header "Create" link are hidden from non-organizers.
- **Only approved conferences**: Public conference list only shows approved conferences.
- **Roles loaded async**: Auth context exposes `rolesLoaded` flag; UserSidebar shows a spinner while roles are being fetched.
- **Active Roles link**: Only visible to users who have organizer or reviewer role.
- **Paper submission**: tealirects to home page after successful submission.
- **Official Website**: Requiteal field in Create Conference form.
- **LoadingSpinner**: Reusable component (`src/components/LoadingSpinner.js`) with `fullPage` and inline variants.
