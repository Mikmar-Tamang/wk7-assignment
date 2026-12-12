# Database Setup Guide

This guide outlines how to configure environment variables and connect the To-Do API to either MongoDB Atlas or a local MongoDB instance before testing the endpoints.

## 1. Create the `.env` File

Create a `.env` file in the root directory of the project (`week7-as`) and add the port and database connection string. Ensure `.env` remains listed in `.gitignore` so credentials are not pushed to GitHub.

**For MongoDB Atlas (Cloud):**
```env
PORT=5000
MONGO_URI="mongodb+srv://<username>:<password>@cluster0.sqgrwbv.mongodb.net/todo-app"
```
Replace `<username>` and `<password>` with the MongoDB Atlas database user credentials.

**For Local MongoDB:**
```env
PORT=5000
MONGO_URI="mongodb://127.0.0.1:27017/todo-app"
```
Ensure the local MongoDB service is running before starting the server.

## 2. How the Connection Works

When the server starts (`server.js`), it loads `.env` using `dotenv` and calls `connectDB()` from `src/config/db.js`. That function runs `mongoose.connect(process.env.MONGO_URI)` to connect to the `todo-app` database, where tasks are stored in the `todos` collection defined in `src/model/todo.js`.

## 3. Run and Test

1. Install packages with `npm install`.
2. Start the server with `npm start` (the terminal will confirm the MongoDB connection and that the server is listening on port `5000`).
3. Open Postman and send a `POST` request to `http://localhost:5000/api/tasks` to verify tasks save properly in the database.