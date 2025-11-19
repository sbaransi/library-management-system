import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AddBookPage from './pages/AddBookPage';
import BooksPage from './pages/BooksPage';
import UpdateBookPage from './pages/UpdateBookPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <h1>Library Management System</h1>
          <div className="nav-links">
            <Link to="/">Add Book</Link>
            <Link to="/books">View Books</Link>
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<AddBookPage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/edit" element={<UpdateBookPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
