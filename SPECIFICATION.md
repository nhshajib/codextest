# eFeedback Peer Review System

This document captures the architecture, algorithms, and specifications for the eFeedback peer review platform.

## System Architecture
- **Frontend:** React, TypeScript, Vite, Tailwind CSS v4.
- **UI Components:** shadcn-ui (Card, Button, Input, Select, Tabs, Dialog, Badge, Alert, Table, Calendar, Popover).
- **Backend:** Supabase Edge Functions using a Hono web server on Deno.
- **Database:** Supabase PostgreSQL acting as a key-value store (`kv_store_d4ce07de`).
- **Authentication:** Supabase Auth (email/password) for instructors; custom token for students.
- **Icons:** Lucide React.
- **Toast Notifications:** Sonner v2.0.3.
- **Date Handling:** date-fns.
- **Architecture Pattern:** React SPA → Hono server → PostgreSQL key-value table.

## Database Schema (Key-Value Store)
Each record is stored under a specific key with JSON values. Index keys store arrays of IDs to support lookups.

### Instructors
- **Key:** `instructor:{instructorId}`
- **Value:** `{ id, name, email, institutionEmail, createdAt, instructorCode, pin }`

### Sections
- **Key:** `section:{sectionId}`
- **Value:** `{ id, instructorId, name, schedule, createdAt }`
- **Index:** `students_by_section:{sectionId}` → `[studentIds]`
- **Index:** `presenters_by_section:{sectionId}` → `[presenterIds]`

### Students
- **Key:** `student:{studentId}`
- **Value:** `{ id, name, email, institutionEmail, sectionId, sectionName, instructorId, instructorCode, createdAt, accessToken }`
- **Index:** `students_by_section:{sectionId}`

### Presenters
- **Key:** `presenter:{presenterId}`
- **Value:** `{ id, sectionId, name, speechType, presentationDate, createdAt }`
- **Index:** `presenters_by_section:{sectionId}`

### Access Codes
- **Key:** `access_code:{accessCode}`
- **Value:** `{ accessCode, pin, instructorId, sectionId, sectionName, speechType, presenters, isActive, createdAt, expiresAt, usageCount, deactivatedAt? }`
- **Index:** `access_codes_by_instructor:{instructorId}` → `[accessCodes]`

### Feedback Entries
- **Key:** `feedback:{feedbackId}`
- **Value:** `{ id, accessCode, section, speechType, presenterName, studentId, studentName, studentEmail, ratings, strengths, improvements, submittedAt }`
- **Indexes:**
  - `feedback_by_student:{studentId}` → `[feedbackIds]`
  - `feedback_by_code:{accessCode}` → `[feedbackIds]`
  - `feedback_by_section:{sectionName}` → `[feedbackIds]`

## Authentication Flows
### Instructor
- **Signup:** Validate name/email/password → POST `/instructor/signup` → create Supabase Auth user → generate 8-char instructor code + 4-digit PIN → store instructor → return access token.
- **Login:** Supabase Auth sign-in → POST `/instructor/login` with access token → backend verifies and returns instructor data.
- **Session Persistence:** Use `supabase.auth.getSession()` on load; store instructor metadata and token in state.

### Student
- **Signup:** Validate name/email/password, instructor code, and section → real-time code lookup (`GET /verify-instructor-code-lookup`) → POST `/student/signup` → create student with section info and custom access token.
- **Login:** POST `/student/login` using email/password; backend finds student and returns custom token.
- **Auth Headers for Student Routes:**
  - `Authorization: Bearer {publicAnonKey}` (required by Supabase).
  - `X-Student-Token: {studentAccessToken}` (custom student auth).

## Core Features & Algorithms
### Section Management (Instructor)
- Create, delete, and list sections with corresponding student/presenter indexes.
- View students in a section via `GET /students/section/{sectionId}`.

### Presenter Management (Instructor)
- Batch add presenters with section, date, and speech type.
- Filter presenters by section, speech type, and date; grouped display by presentation date.
- Delete presenters and clean up index mappings.

### Access Code Generation (Instructor)
- Generate 6-char access codes (excluding `O/0/I/1`) and 4-digit PINs for selected presenters and sections.
- Access codes track activation state, expiry (default +2 hours), usage count, and instructor association.
- Support deactivate, reactivate (extend expiry), and delete operations.

### Student Feedback Submission
- Verify access code + PIN (`POST /access-codes/verify`).
- Display time remaining until `expiresAt` with periodic updates.
- Submit feedback with presenter selection, five rating categories (1–5), and text areas (min 10 chars each) via `POST /feedback` using required headers.
- Backend stores feedback, updates indexes, and increments usage count.

### View Feedback (Student)
- Retrieve personal feedback history (`GET /feedback/student`), sorted by newest first.
- Filter by section, speech type, presenter, and sort order; show counts and star-based rating display.

### Feedback Analytics (Instructor)
- Section-based counts (`GET /feedback/section/{sectionId}/counts`) summarize submissions per student and total.
- Access-code summaries (`GET /feedback/code/{accessCode}`) group feedback counts by presenter.

### Instructor Code & PIN Management
- Display instructor code and PIN via `GET /instructor/{instructorId}/pins` with copy/change options.
- Change instructor code (`PUT /instructor/change-code`) and PIN (`PUT /instructor/change-pin`) with regeneration and UI updates.

## UI/UX Specifications
- **Visual Style:** Glassmorphism cards, gradient headers, shadowed rounded components using primary blues/purples; accent colors for success/destructive states.
- **Responsive Breakpoints:** mobile (<640px), tablet (≥640px), desktop (≥768px), large (≥1024px), XL (≥1280px).
- **Mobile-First:** Full-width inputs, stacked layouts, horizontal scroll tables, reduced padding, touch-friendly targets (≥44px height).
- **Rating Input:** Full text on desktop; numeric labels with legend on mobile.
- **Other UI Details:** Large readable code displays, sizable copy buttons, stacked feedback cards.

## API Endpoint Summary
Base URL: `https://{projectId}.supabase.co/functions/v1/make-server-d4ce07de`

### Instructor Endpoints
1. `POST /instructor/signup` – create instructor and return access token.
2. `POST /instructor/login` – verify Supabase JWT and return instructor data.
3. `GET /instructor/{instructorId}/pins` – return instructor code and PIN (auth required).
4. `PUT /instructor/change-code` – generate and return new instructor code (auth required).
5. `PUT /instructor/change-pin` – generate and return new PIN (auth required).

### Section Endpoints
6. `POST /sections` – create section and initialize indexes.
7. `GET /sections/instructor/{instructorId}` – list sections by instructor.
8. `DELETE /sections/{sectionId}` – delete section and related students/presenters.

### Student Endpoints
9. `GET /verify-instructor-code-lookup?code={code}` – validate instructor code and return sections.
10. `POST /student/signup` – register student with instructor code and section; returns custom token.
11. `POST /student/login` – find student by email and return custom token.
12. `GET /students/section/{sectionId}` – list students in a section.

### Presenter Endpoints
13. `POST /presenters/batch` – batch-create presenters for a section.
14. `GET /presenters/section/{sectionId}` – list presenters for a section.
15. `DELETE /presenters/{presenterId}` – delete a presenter and clean up indexes.

### Access Code Endpoints
16. `POST /access-codes` – generate access code + PIN for section/speech type/presenters.
17. `POST /access-codes/verify` – validate code + PIN and check active/expiry status.
18. `GET /access-codes/instructor/{instructorId}` – list access codes by instructor.
19. `PUT /access-codes/{code}/deactivate` – deactivate a code.
20. `PUT /access-codes/{code}/reactivate` – reactivate code and extend expiry (+2 hours).
21. `DELETE /access-codes/{code}` – delete a code and remove from instructor index.

### Feedback Endpoints
22. `POST /feedback` – submit feedback (requires Supabase anon key + `X-Student-Token`).
23. `GET /feedback/student` – list feedback for the authenticated student.
24. `GET /feedback/code/{accessCode}` – summarize feedback counts grouped by presenter.
25. `GET /feedback/section/{sectionId}/counts` – summarize feedback counts per student in a section.

## User Flows
### Instructor Flow
1. Sign up with .edu email → auto-generate instructor code + PIN.
2. Log in to dashboard.
3. Create sections and add presenters.
4. Generate access codes for specific presenters.
5. Share codes with students; monitor usage and feedback summaries.
6. Manage codes (deactivate/reactivate/delete) and change instructor code/PIN.
7. View analytics per section and access code.

### Student Flow
1. Sign up with .edu email, instructor code verification, and section selection.
2. Log in to feedback page.
3. Enter access code + PIN during session; verify and see time remaining.
4. Submit feedback with ratings and comments; can submit multiple entries.
5. View personal feedback history with filters and sorting.

## Security, Validation, and Business Rules
- Validate .edu emails; passwords ≥ 6 chars; instructor codes (8 chars); access codes (6 chars, exclude `O/0/I/1`); PINs (4 digits); section and presenter names (≥ 2 chars); ratings (1–5); text fields (≥ 10 chars).
- Instructor routes use Supabase JWT; student routes use custom UUID tokens via `X-Student-Token` plus Supabase `Authorization` header.
- Access codes expire after 2 hours (configurable) and track usage count; multiple submissions are allowed per session.
- Feedback entries are immutable by students; deleting access codes does not remove feedback.
- Instructors can only manage their own data; students can only submit/view their own feedback.
- Anonymous to presenters; real-time updates rely on manual refresh (no polling).

## Deployment Notes
Environment variables:
- `SUPABASE_URL=https://{projectId}.supabase.co`
- `SUPABASE_ANON_KEY={public-anon-key}`
- `SUPABASE_SERVICE_ROLE_KEY={service-role-key}`
- `SUPABASE_DB_URL={postgres-connection-string}`

Supabase setup:
- Create project and deploy Edge Function from `supabase/functions/server/`.
- Create `kv_store_d4ce07de` table (`key` TEXT PRIMARY KEY, `value` JSONB).
- Enable email/password Auth and configure CORS for Edge Function.

Frontend deployment:
- `npm install`
- `npm run build`
- Deploy `dist/` to hosting (e.g., Vercel, Netlify).
