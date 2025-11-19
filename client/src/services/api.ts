import axios from 'axios';

const API_URL = 'http://localhost:5002/api';

export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  publication_year: number;
  available_copies: number;
  categories: string;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface BookInput {
  title: string;
  author: string;
  isbn: string;
  publication_year: number;
  available_copies: number;
  category_ids: number[];
}

export async function getAllBooks(): Promise<Book[]> {
  const response = await axios.get(`${API_URL}/books`);
  return response.data;
}

export async function getAllCategories(): Promise<Category[]> {
  const response = await axios.get(`${API_URL}/books/categories`);
  return response.data;
}

export async function addBook(book: BookInput): Promise<void> {
  await axios.post(`${API_URL}/books`, book);
}

export async function updateBook(id: number, book: BookInput): Promise<void> {
  await axios.put(`${API_URL}/books/${id}`, book);
}

export async function deleteBook(id: number): Promise<void> {
  await axios.delete(`${API_URL}/books/${id}`);
}
