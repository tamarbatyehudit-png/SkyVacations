# Sky Vacations ✈️

A full-stack vacation management app where users can browse, like, and manage vacations.

## Tech Stack
- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express, TypeScript
- **Database:** MySQL
- **Deployment:** Docker

## Features
- User registration and login (JWT auth)
- Browse all vacations with images
- Like/unlike vacations
- Admin panel: add, edit, delete vacations
- Likes statistics chart (admin only)

## Run with Docker
Make sure Docker Desktop is running, then:
```bash
docker-compose up --build -d
```
Open http://localhost in your browser.

## Run Locally (Development)
```bash
# Backend
cd Backend
npm install
npm run dev

# Frontend
cd Frontend
npm install
npm run dev
```