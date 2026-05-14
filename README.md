# SecureAuth MERN App

A complete production-ready MERN Stack Web Application with JWT Authentication, Role-Based Access Control, and a modern glassmorphism UI using Tailwind CSS.

## Features

- **User Registration & Login**: Secure authentication flow with bcrypt password hashing.
- **JWT Authentication**: Stateless, secure JSON Web Tokens for session management.
- **Role-Based Authorization**: Granular access control for `user`, `manager`, and `admin` roles.
- **Protected Routes**: Frontend and backend route protection.
- **Modern UI**: Responsive, glassmorphism design using Tailwind CSS.
- **Axios Interceptors**: Automatic token injection for authenticated requests.
- **Error Handling**: Centralized error middleware on the backend.

## Project Structure

```text
SecureAuth/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route logic
│   ├── middleware/      # Auth & Error middlewares
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API route definitions
│   ├── .env.example     # Environment variables example
│   └── server.js        # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/  # Reusable UI components (Navbar, ProtectedRoute)
    │   ├── context/     # React Context for state management
    │   ├── pages/       # Application views (Home, Login, Dashboards, etc.)
    │   ├── services/    # Axios API configuration
    │   ├── App.jsx      # Main application router
    │   └── index.css    # Global Tailwind styles
    └── tailwind.config.js
```

## Authentication Flow

1. **Registration**: User provides details. Backend hashes the password using bcrypt and stores the user in MongoDB. A JWT token is generated and returned.
2. **Login**: User provides credentials. Backend verifies the password. If valid, a JWT token is generated and returned.
3. **Storage**: Frontend stores the JWT token in `localStorage`.
4. **API Requests**: Axios interceptor automatically attaches the `Bearer {token}` to the `Authorization` header of outgoing requests.
5. **Backend Protection**: The `protect` middleware verifies the token and attaches the user object to `req.user`. The `authorize` middleware checks if `req.user.role` matches the allowed roles.
6. **Frontend Routing**: `ProtectedRoute` component checks if the user is logged in and has the required role. If not, they are redirected.

## API Documentation

### Auth Routes (`/api/auth`)

- **POST `/register`**
  - **Body**: `{ name, email, password, role }` (role can be 'user', 'manager', 'admin')
  - **Access**: Public
  - **Desc**: Registers a new user and returns a token.

- **POST `/login`**
  - **Body**: `{ email, password }`
  - **Access**: Public
  - **Desc**: Authenticates a user and returns a token.

- **GET `/me`**
  - **Headers**: `Authorization: Bearer <token>`
  - **Access**: Private
  - **Desc**: Returns current logged-in user data.

## Installation Guide

### Prerequisites
- Node.js (v16+)
- MongoDB (Local instance or MongoDB Atlas cluster)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory based on `.env.example`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
```

Start the backend server:
```bash
npm run dev
# Server will start on http://localhost:5000
```

### 2. Frontend Setup

Open a new terminal window:

```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
# App will start on http://localhost:5173
```

## Deployment Guide

### Backend (Render or Railway)
1. Push your code to GitHub.
2. Connect your repository to Render/Railway.
3. Set the build command to `npm install`.
4. Set the start command to `node server.js`.
5. Add the necessary Environment Variables (`MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`).

### Frontend (Vercel)
1. Push your code to GitHub.
2. Import the `frontend` folder to Vercel.
3. Vercel will automatically detect the Vite React configuration.
4. Set the Build Command to `npm run build`.
5. If necessary, configure a rewrite in `vercel.json` for React Router SPA behavior.

---

## Assignment Answers

### Q1. MongoDB Aggregation Framework
**What is it?**
MongoDB Aggregation is basically a pipeline to process data. Instead of just querying documents, we pass them through multiple stages where we can filter, group, or calculate things before getting the final result.

**Use Case: Calculate total sales per category**
Here's how I would write the pipeline for this:
```javascript
db.orders.aggregate([
  // First, we just want the shipped orders
  { $match: { status: "shipped" } },
  
  // Then we group them by category and add up the amounts
  { $group: { 
      _id: "$category", 
      totalSales: { $sum: "$amount" } 
    } 
  },
  
  // Finally, sort them from highest sales to lowest
  { $sort: { totalSales: -1 } }
])
```

### Q2. Higher-Order Components (HOCs) in React
**What are HOCs?**
A Higher-Order Component is basically a function that takes a component as an argument and returns a new, upgraded component. It's really useful when we want to share the same logic across multiple components without copy-pasting code (like checking if a user is logged in).

**Example: Reusing Authentication Logic**
Instead of writing auth checks in every private page, I would wrap the component in a `withAuth` HOC.

```javascript
import React from 'react';
import { Navigate } from 'react-router-dom';

const withAuth = (WrappedComponent) => {
  return (props) => {
    // simple check to see if token exists
    const isAuthenticated = !!localStorage.getItem('token'); 

    // if they are logged in, show the component, otherwise send to login
    if (isAuthenticated) {
      return <WrappedComponent {...props} />;
    } else {
      return <Navigate to="/login" replace />;
    }
  };
};

export default withAuth;
```

---
**Enjoy your secure MERN Stack application!**
