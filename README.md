# Student Management System — Firebase + Vercel

This version removes Hatchable authentication, API routes, and PostgreSQL migrations. It uses Firebase Authentication (Email/Password) and Cloud Firestore directly from the browser, and can be deployed as a static site on Vercel.

## Features
- Email/password sign-up and sign-in
- Student registration and searchable student list
- Attendance records
- Fee payment records
- Exam result records
- Dashboard summary
- Per-user data separation in Firestore

## 1. Firebase setup
1. Open Firebase Console and select project `students-management-syst-ffaf1`.
2. In Authentication → Sign-in method, enable **Email/Password**.
3. Confirm Cloud Firestore is created.
4. In Firestore → Rules, publish the contents of `firestore.rules` from this repository.
5. In Authentication → Settings → Authorized domains, add your Vercel domain after deployment (for example `your-project.vercel.app`).

The Firestore rules restrict each signed-in user to their own `/users/{uid}/...` data. Do not use open test rules in production.

## 2. Run locally
This is a static HTML application using Firebase's browser ES modules from Google's CDN. You can use VS Code Live Server or any static HTTP server. Opening the HTML file directly with `file://` may block module imports.

## 3. Deploy to Vercel
1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the GitHub repository.
3. Framework Preset: **Other**.
4. Build Command: leave empty; Output Directory: `.` (project root).
5. Deploy.
6. Add the deployed `*.vercel.app` domain to Firebase Authentication → Authorized domains.

## Data structure
Each account has its own collections:
- `users/{uid}/students/{documentId}`
- `users/{uid}/attendance/{documentId}`
- `users/{uid}/fees/{documentId}`
- `users/{uid}/exams/{documentId}`

## Notes
- The Firebase web config is included in `index.html`; Firebase web API keys are not server secrets. Security is enforced by Firestore Rules and Firebase Authentication.
- This version has per-user isolation, but does not yet include admin/teacher roles, institution-wide shared accounts, exports, or advanced reports.
- Student records are stored under the account that created them. Different user accounts do not automatically share student records.
