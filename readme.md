# Complete Backend Server Guide (Node.js + Express + MongoDB)

This guide walks you **from absolute zero** to a **working backend server** using **Node.js, Express.js, and MongoDB**. Follow steps in order. Do NOT skip.

---

## 1. Prerequisites

Make sure you have:

* Node.js (LTS recommended)
* npm (comes with Node.js)
* MongoDB Atlas account (cloud MongoDB)
* Code editor (VS Code)

Check installation:

```bash
node -v
npm -v
```

---

## 2. Create Backend Folder

```bash
mkdir backend
cd backend
```

---

## 3. Initialize npm (MANDATORY STEP)

```bash
npm init -y
```

This creates `package.json`. Without this file, **nothing works**.

---

## 4. Install Required Packages

### Core dependencies

```bash
npm install express cors dotenv mongoose
```

### Development dependency

```bash
npm install --save-dev nodemon
```

After this, your folder will look like:

```
backend/
 ├── node_modules/
 ├── package.json
 ├── package-lock.json
```

---

## 5. Project Folder Structure (Recommended)

```
backend/
 ├── config/
 │   └── db.js
 ├── routes/
 │   └── test.route.js
 ├── .env
 ├── server.js
 └── package.json
```

---

## 6. Setup Environment Variables

Create `.env` file:

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

⚠️ Never push `.env` to GitHub.

---

## 7. MongoDB Connection (config/db.js)

```js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDB;
```

---

## 8. Create Express Server (server.js)

```js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

// load env variables
dotenv.config();

// connect database
connectDB();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Backend server running successfully 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

## 9. Setup Scripts in package.json

Update `package.json`:

```json
{
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

---

## 10. Run the Server

```bash
npm run dev
```

Expected output:

```
MongoDB Connected: cluster0.xxxxx.mongodb.net
Server running on port 5000
```

Visit:

```
http://localhost:5000
```

---

## 11. Common Mistakes (IMPORTANT)

- ❌ Forgetting `npm init -y`
- ❌ Forgetting `"type": "module"`
- ❌ Wrong MongoDB URI
- ❌ Running npm outside backend folder
- ❌ Not using `.env`

---