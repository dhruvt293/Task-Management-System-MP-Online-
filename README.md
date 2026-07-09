# Task Management Application

A full-stack web application built with React, Node.js, Express, and MongoDB to manage and track software development tasks.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **Deployment:** Ready for Vercel

  <img width="1892" height="917" alt="image" src="https://github.com/user-attachments/assets/48489ea4-1df2-4988-8d89-7652bb874ebd" />


## Folder Structure
```
task-management/
│
├── client/           # React frontend
│
├── server/           # Express backend
│
└── vercel.json       # Vercel deployment configuration
```

## Features
- Create tasks with ID, Employee Name, Title, and Completion status
- View all submitted tasks in a dynamic table
- Clean, modern UI with Tailwind CSS and glassmorphism styling
- Responsive design for all screen sizes

## Prerequisites
- Node.js (v16+)
- MongoDB connection string (MongoDB Atlas)

## Installation & Local Development

### 1. Backend Setup
```bash
cd server
npm install
```
- Create a `.env` file in the `server` directory (or use the provided template).
- Add your MongoDB connection string: `MONGODB_URI=your_mongodb_connection_string`
- Start the server:
```bash
npm run dev
# Server will run on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
# Client will run on http://localhost:5173
```

## API Endpoints
- **POST /api/tasks:** Creates a new task.
- **GET /api/tasks:** Retrieves all submitted tasks.

## Vercel Deployment Instructions

This project is fully configured for Vercel deployment using a monorepo structure.

1. Push your code to a GitHub repository.
2. Go to Vercel and select **"Add New Project"**.
3. Import your GitHub repository.
4. **Important Settings:**
   - **Framework Preset:** Other (or leave blank)
   - **Root Directory:** `./` (Leave it at the root to allow `vercel.json` to handle both client and server).
   - Alternatively, you can deploy just the `client` as one project and `server` as a separate project if preferred.
5. In the **Environment Variables** section on Vercel, add your `MONGODB_URI`.
6. Click **Deploy**.

*The `vercel.json` automatically routes `/api/*` to the Express backend and all other traffic to the React frontend.*
