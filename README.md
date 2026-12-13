# Student Management System – Attendance Share Options

Attendance sharing now has two separate WhatsApp text actions:
- Only Absence List Share
- Only Present List Share

Choose a date and optionally a class before sharing. The WhatsApp message contains the selected list only, with date, class, count, roll number and student name. No generated-by footer is included. Separate Excel/PDF downloads are also available for present and absent lists.

Deploy by replacing both `index.html` and `public/index.html` in the repository. Firebase configuration and existing security rules remain unchanged.
\n\n## Login form update\nThe login form now keeps the entered email address after an authentication error and displays clearer Firebase error messages. Check Firebase Authentication > Sign-in method (Email/Password enabled) and Authentication > Settings > Authorized domains (add your Vercel domain).\n