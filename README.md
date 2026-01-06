# eFeedback reference UI

This project implements a React + TypeScript single-page experience for the eFeedback peer review platform described in
[SPECIFICATION.md](SPECIFICATION.md). It showcases instructor workflows (sections, presenters, access codes) and student
flows (enrollment, access-code verification, feedback submission, and history) using Tailwind-styled components.

## Getting started

1. Install dependencies
   ```bash
   npm install
   ```
2. Run the dev server
   ```bash
   npm run dev
   ```
3. Open the app at the printed localhost URL.

The UI uses mocked data to mirror the documented flows and can be wired to Supabase Edge Functions using the placeholders
in `src/utils/supabase/info.tsx`.
