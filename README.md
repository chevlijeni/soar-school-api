# School Management System API

Backend technical challenge implementation using Node.js, Express, and MongoDB.

## Features

- JWT Authentication
- Role-Based Access Control (RBAC)
- Schools, Classrooms, Students management
- Student classroom transfer
- Input validation
- RESTful API design

## Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Auth

## Setup Instructions

1. Install dependencies

npm install

2. Create .env file

JWT_SECRET=your_secret
MONGO_URI=your_mongodb_connection

3. Run server

npm start

Server runs on:
http://localhost:5000

## API Endpoints

Auth
POST /auth/register
POST /auth/login

Schools
POST /schools
GET /schools

Classrooms
POST /classrooms
GET /classrooms

Students
POST /students
GET /students
POST /students/:id/transfer

## Authentication

Use JWT token in header:

Authorization: Bearer TOKEN

## Notes

- School admins are limited to their school resources
- Students belong to classrooms
- Classrooms belong to schools