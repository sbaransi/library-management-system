import React, { useState, useEffect } from 'react';
import { Book, deleteBook, getAllBooks } from '../services/api';
import { useNavigate } from 'react-router-dom';
import '../styles/BooksTable.css';

const BooksTable: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    try {
      const data = await getAllBooks();
      setBooks(data);
    } catch (error) {
      console.error('Error loading books:', error);
    }
  }

  async function handleDelete(id: number) {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await deleteBook(id);
        await loadBooks();
      } catch (error) {
        console.error('Error deleting book:', error);
        alert('Failed to delete book');
      }
    }
  }

  function handleEdit(book: Book) {
    navigate('/edit', { state: { book } });
  }

  return (
    <div className="table-container">
      <h2>Library Books</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
            <th>Year</th>
            <th>Available Copies</th>
            <th>Categories</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.isbn}</td>
              <td>{book.publication_year}</td>
              <td>{book.available_copies}</td>
              <td>{book.categories || 'None'}</td>
              <td>
                <button 
                  className="edit-btn" 
                  onClick={() => handleEdit(book)}
                >
                  Edit
                </button>
                <button 
                  className="delete-btn" 
                  onClick={() => handleDelete(book.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {books.length === 0 && <p className="no-data">No books found</p>}
    </div>
  );
};

export default BooksTable;
