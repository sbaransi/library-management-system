import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/database";
import booksRouter from "./routes/books";

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());

app.use("/api/books", booksRouter);

async function startServer() {
  try {
    const connection = await pool.getConnection();
    console.log("Connected to MySQL database");
    connection.release();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error connecting to database:", error);
    process.exit(1);
  }
}

startServer();
