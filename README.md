# Library Management System

A full-stack library management application with Docker containerization.

## Features
- Add, update, delete books
- Multiple categories per book (many-to-many relationship)
- JOIN queries for fetching books with categories
- Full CRUD operations including UPDATE
- Dockerized MySQL, Express server, and React client

## Tech Stack
- **Frontend**: React with TypeScript
- **Backend**: Express with TypeScript
- **Database**: MySQL 8.0
- **Containerization**: Docker & Docker Compose

## Project Structure
```
library-management-system/
├── client/          # React TypeScript frontend
├── server/          # Express TypeScript backend
├── db/              # MySQL initialization scripts
└── docker-compose.yml  # Orchestrates all services
```

## Getting Started

### Prerequisites
- Docker Desktop installed

### Running the Application

1. **Start all services**:
   ```bash
   docker-compose up --build
   ```

2. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5002
   - MySQL: localhost:3307

3. **Stop the application**:
   ```bash
   docker-compose down
   ```

4. **Remove all data** (including database):
   ```bash
   docker-compose down -v
   ```

## API Endpoints

- `GET /api/books` - Get all books with categories
- `GET /api/books/categories` - Get all categories
- `POST /api/books` - Add new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

## Database Schema

### books
- id, title, author, isbn, publication_year, available_copies, created_at

### categories
- id, name

### book_categories (junction table)
- book_id, category_id

## Development

To run without Docker:

1. **Start MySQL**:
   ```bash
   cd db
   docker-compose up -d
   ```

2. **Start server**:
   ```bash
   cd server
   npm install
   npm start
   ```

3. **Start client**:
   ```bash
   cd client
   npm install
   npm start
   ```
