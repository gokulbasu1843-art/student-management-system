# Student Management System — Firebase + Vercel

## Features
- Firebase Email/Password authentication
- Firestore-backed student, attendance, fee and exam records
- Custom class management (type any class/course name)
- Class-specific subject management
- Class-aware subject selection while entering exam marks
- Exam result export to Excel (.xlsx) and PDF (.pdf)
- Responsive mobile navigation and layout

## Deploy
1. Replace the files in your GitHub repository with the contents of this ZIP.
2. In Vercel, import/redeploy the repository using Framework Preset `Other`, with no build command and output directory `.`.
3. Add your Vercel domain to Firebase Authentication > Settings > Authorized domains.
4. Publish `firestore.rules` in Firebase Firestore > Rules.

## Firestore Rules
The included rules isolate each user's records under `users/{uid}/...`. They are suitable for private per-account records. For a shared school-wide database with admin/teacher roles, implement role-based access rules before using it with multiple staff accounts.

## Notes
Excel and PDF export use SheetJS and jsPDF libraries loaded from public CDNs, so exports require an internet connection. Class and subject records are stored in the signed-in user's Firestore collections.


Student registration now accepts a manually typed Class, Subject, and Course / Stream. The Student List displays Class, Subject, and Course / Stream as separate columns.
