MERN Task Manager

This is a simple Task Manager application built using the MERN stack (MongoDB, Express, React, Node.js).
The application allows users to add and delete tasks, with all data stored securely in MongoDB.

This project is created to understand full-stack development and real-world communication between frontend and backend.

Features

Add new tasks

View all tasks

Delete existing tasks

Responsive user interface

Data stored in MongoDB

REST API based backend

Tech Stack
Frontend

React.js

Tailwind CSS

Fetch API

Backend

Node.js

Express.js

MongoDB

Mongoose

Project Structure
root
│
├── client/          React frontend
│
└── server/          Node and Express backend
    ├── models       MongoDB schemas
    ├── routes       API routes
    ├── config       Database configuration
    ├── .env         Environment variables
    └── server.js    Main server file

How the Application Works

The user enters a task in the input field

React sends the task to the backend using an API request

The Express server receives the request

The task is saved in MongoDB

All tasks are sent back to the frontend

The user can delete tasks, which removes them from the database

API Endpoints
Get all tasks
GET /api/tasks

Add a task
POST /api/tasks
Body:
{
  "text": "Learn MERN"
}

Delete a task
DELETE /api/tasks/:id

Installation and Setup
Step 1: Clone the repository
git clone <repository-url>

Step 2: Backend setup
cd server
npm install


Create a .env file in the server folder:

MONGO_URI=your_mongodb_connection_string
PORT=5000


Start the backend server:

npx nodemon server.js

Step 3: Frontend setup
cd client
npm install
npm start
