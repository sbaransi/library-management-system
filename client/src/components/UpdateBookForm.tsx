import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { updateBook, getAllCategories, Category, Book } from '../services/api';
import '../styles/AddBookForm.css';

const UpdateBookForm: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const book = location.state?.book as Book;

  const [title, setTitle] = useState(book?.title || '');
  const [author, setAuthor] = useState(book?.author || '');
  const [isbn, setIsbn] = useState(book?.isbn || '');
  const [publicationYear, setPublicationYear] = useState(String(book?.publication_year || ''));
  const [availableCopies, setAvailableCopies] = useState(String(book?.available_copies || ''));
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showPopup, setShowPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (book && categories.length > 0) {
      const bookCategoryNames = book.categories ? book.categories.split(',') : [];
      const bookCategoryIds = categories
        .filter(cat => bookCategoryNames.includes(cat.name))
        .map(cat => cat.id);
      setSelectedCategories(bookCategoryIds);
    }
  }, [book, categories]);

  async function loadCategories() {
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  }

  function handleCategoryToggle(categoryId: number) {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter(id => id !== categoryId));
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage('');

    if (!title || !author || !isbn || !publicationYear || !availableCopies) {
      setErrorMessage('All fields are required');
      return;
    }

    if (selectedCategories.length === 0) {
      setErrorMessage('Please select at least one category');
      return;
    }

    try {
      await updateBook(book.id, {
        title,
        author,
        isbn,
        publication_year: Number(publicationYear),
        available_copies: Number(availableCopies),
        category_ids: selectedCategories
      });

      setShowPopup(true);
      setTimeout(() => {
        setShowPopup(false);
        navigate('/books');
      }, 2000);
    } catch (error: any) {
      if (error.response?.data?.error) {
        setErrorMessage(error.response.data.error);
      } else {
        setErrorMessage('Failed to update book');
      }
    }
  }

  if (!book) {
    return <div>No book selected</div>;
  }

  return (
    <div className="form-container">
      <h2>Update Book</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter book title"
          />
        </div>

        <div className="form-group">
          <label>Author:</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author name"
          />
        </div>

        <div className="form-group">
          <label>ISBN:</label>
          <input
            type="text"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            placeholder="Enter ISBN"
          />
        </div>

        <div className="form-group">
          <label>Publication Year:</label>
          <input
            type="number"
            value={publicationYear}
            onChange={(e) => setPublicationYear(e.target.value)}
            placeholder="Enter year"
            min="1000"
            max="2100"
          />
        </div>

        <div className="form-group">
          <label>Available Copies:</label>
          <input
            type="number"
            value={availableCopies}
            onChange={(e) => setAvailableCopies(e.target.value)}
            placeholder="Enter number of copies"
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Categories (select multiple):</label>
          <div className="categories-checkboxes">
            {categories.map(category => (
              <label key={category.id} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.id)}
                  onChange={() => handleCategoryToggle(category.id)}
                />
                {category.name}
              </label>
            ))}
          </div>
        </div>

        {errorMessage && <div className="error-message">{errorMessage}</div>}

        <button type="submit" className="submit-btn">Update Book</button>
        <button 
          type="button" 
          className="cancel-btn" 
          onClick={() => navigate('/books')}
        >
          Cancel
        </button>
      </form>

      {showPopup && (
        <div className="popup">
          <p>Book updated successfully!</p>
        </div>
      )}
    </div>
  );
};

export default UpdateBookForm;
