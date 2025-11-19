import { Router, Request, Response } from "express";
import pool from "../config/database";
import { RowDataPacket, ResultSetHeader } from "mysql2";

const router = Router();

// GET all books with their categories (using JOIN)
router.get("/", async (req: Request, res: Response) => {
  try {
    const query = `
      SELECT 
        b.id,
        b.title,
        b.author,
        b.isbn,
        b.publication_year,
        b.available_copies,
        b.created_at,
        GROUP_CONCAT(c.name) as categories
      FROM books b
      LEFT JOIN book_categories bc ON b.id = bc.book_id
      LEFT JOIN categories c ON bc.category_id = c.id
      GROUP BY b.id
      ORDER BY b.created_at DESC
    `;

    const [rows] = await pool.query<RowDataPacket[]>(query);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});

// GET all categories
router.get("/categories", async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM categories ORDER BY name"
    );
    res.json(rows);
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

// POST new book with categories
router.post("/", async (req: Request, res: Response) => {
  try {
    const {
      title,
      author,
      isbn,
      publication_year,
      available_copies,
      category_ids,
    } = req.body;

    if (
      !title ||
      !author ||
      !isbn ||
      !publication_year ||
      available_copies === undefined
    ) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    // Check if ISBN already exists
    const [existing] = await pool.query<RowDataPacket[]>(
      "SELECT id FROM books WHERE isbn = ?",
      [isbn]
    );

    if (existing.length > 0) {
      res.status(400).json({ error: "Book with this ISBN already exists" });
      return;
    }

    // Insert book
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO books (title, author, isbn, publication_year, available_copies) VALUES (?, ?, ?, ?, ?)",
      [title, author, isbn, publication_year, available_copies]
    );

    const bookId = result.insertId;

    // Insert book-category relationships
    if (category_ids && category_ids.length > 0) {
      const values = category_ids.map((catId: number) => [bookId, catId]);
      await pool.query(
        "INSERT INTO book_categories (book_id, category_id) VALUES ?",
        [values]
      );
    }

    res.status(201).json({ id: bookId, message: "Book added successfully" });
  } catch (error) {
    console.error("Error adding book:", error);
    res.status(500).json({ error: "Failed to add book" });
  }
});

// PUT update book
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      title,
      author,
      isbn,
      publication_year,
      available_copies,
      category_ids,
    } = req.body;

    if (
      !title ||
      !author ||
      !isbn ||
      !publication_year ||
      available_copies === undefined
    ) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    // Check if ISBN exists for another book
    const [existing] = await pool.query<RowDataPacket[]>(
      "SELECT id FROM books WHERE isbn = ? AND id != ?",
      [isbn, id]
    );

    if (existing.length > 0) {
      res
        .status(400)
        .json({ error: "Another book with this ISBN already exists" });
      return;
    }

    // Update book
    await pool.query(
      "UPDATE books SET title = ?, author = ?, isbn = ?, publication_year = ?, available_copies = ? WHERE id = ?",
      [title, author, isbn, publication_year, available_copies, id]
    );

    // Update categories: delete old and insert new
    await pool.query("DELETE FROM book_categories WHERE book_id = ?", [id]);

    if (category_ids && category_ids.length > 0) {
      const values = category_ids.map((catId: number) => [id, catId]);
      await pool.query(
        "INSERT INTO book_categories (book_id, category_id) VALUES ?",
        [values]
      );
    }

    res.json({ message: "Book updated successfully" });
  } catch (error) {
    console.error("Error updating book:", error);
    res.status(500).json({ error: "Failed to update book" });
  }
});

// DELETE book
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM books WHERE id = ?", [id]);

    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    console.error("Error deleting book:", error);
    res.status(500).json({ error: "Failed to delete book" });
  }
});

export default router;
