# Student Management System

This repository contains the source files for the current Student Management System.

## Features
- Student registration and searchable student list
- Attendance records
- Fee payment records
- Exam result records
- Dashboard summary
- Email sign-in through Hatchable authentication

## Project structure
- `public/index.html` — frontend (HTML, CSS and JavaScript)
- `api/records.js` — backend API
- `migrations/` — PostgreSQL database tables
- `hatchable.toml` — authentication configuration

## Important hosting note
This version uses the Hatchable platform SDK (`hatchable`), Hatchable email authentication, and its managed PostgreSQL database. Uploading this ZIP to GitHub stores the source code, but GitHub Pages alone cannot run the backend API or provide this database/authentication. To run the current version as-is, deploy it on Hatchable. For another host, the backend and authentication/database integration must be adapted.

## Deploying the current version
1. Create/open a Hatchable project.
2. Add the files using the same folder structure.
3. Deploy the project so the SQL migrations run and the API route is registered.
4. Set project visibility to Public in Hatchable Settings if visitors need to access the app.
