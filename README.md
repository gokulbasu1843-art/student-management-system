# Student Management System — Firebase + Vercel

This package contains the Firebase-connected Student Management System frontend.

## Mobile layout fix
The responsive layout now switches the authenticated dashboard to a single-column layout on screens 620px wide and below. The navigation remains horizontally scrollable, and the dashboard content uses the full screen width. Desktop layout is unchanged.

## Deploy
- Import the GitHub repository into Vercel.
- Framework Preset: Other.
- Build Command: leave blank.
- Output Directory: `.` when deploying the root `index.html`.
- Add your Vercel domain to Firebase Authentication → Settings → Authorized domains.

## Firestore rules
Use the `firestore.rules` file in Firebase Console → Firestore Database → Rules.
