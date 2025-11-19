import React, { useState, useEffect } from 'react';
import { addBook, getAllCategories, Category } from '../services/api';
import '../styles/AddBookForm.css';

const AddBookForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publicationYear, setPublicationYear] = useState('');
  const [availableCopies, setAvailableCopies] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showPopup, setShowPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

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
      await addBook({
        title,
        author,
        isbn,
        publication_year: Number(publicationYear),
        available_copies: Number(availableCopies),
        category_ids: selectedCategories
      });

      setTitle('');
      setAuthor('');
      setIsbn('');
      setPublicationYear('');
      setAvailableCopies('');
      setSelectedCategories([]);
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 3000);
    } catch (error: any) {
      if (error.response?.data?.error) {
        setErrorMessage(error.response.data.error);
      } else {
        setErrorMessage('Failed to add book');
      }
    }
  }

  return (
    <div className="form-container">
      <h2>Add New Book</h2>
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

        <button type="submit" className="submit-btn">Add Book</button>
      </form>

      {showPopup && (
        <div className="popup">
          <p>Book added successfully!</p>
        </div>
      )}
    </div>
  );
};

export default AddBookForm;
