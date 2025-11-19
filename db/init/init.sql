CREATE DATABASE IF NOT EXISTS library_db;
USE library_db;

-- Books table
CREATE TABLE IF NOT EXISTS books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(20) UNIQUE NOT NULL,
    publication_year INT NOT NULL,
    available_copies INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

-- Junction table for many-to-many relationship
CREATE TABLE IF NOT EXISTS book_categories (
    book_id INT NOT NULL,
    category_id INT NOT NULL,
    PRIMARY KEY (book_id, category_id),
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Insert sample categories
INSERT INTO categories (name) VALUES 
    ('Fiction'),
    ('Non-Fiction'),
    ('Science'),
    ('Technology'),
    ('History'),
    ('Biography');

-- Insert sample books
INSERT INTO books (title, author, isbn, publication_year, available_copies) VALUES
    ('Clean Code', 'Robert C. Martin', '978-0132350884', 2008, 5),
    ('The Pragmatic Programmer', 'Andrew Hunt', '978-0135957059', 2019, 3),
    ('Sapiens', 'Yuval Noah Harari', '978-0062316097', 2015, 7),
    ('Educated', 'Tara Westover', '978-0399590504', 2018, 4);

-- Link books to categories
INSERT INTO book_categories (book_id, category_id) VALUES
    (1, 2), -- Clean Code -> Non-Fiction
    (1, 4), -- Clean Code -> Technology
    (2, 2), -- Pragmatic Programmer -> Non-Fiction
    (2, 4), -- Pragmatic Programmer -> Technology
    (3, 2), -- Sapiens -> Non-Fiction
    (3, 5), -- Sapiens -> History
    (4, 2), -- Educated -> Non-Fiction
    (4, 6); -- Educated -> Biography
