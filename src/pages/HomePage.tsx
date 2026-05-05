import BookCard from '../components/book/BookCard';
import type { Book } from '../types/book';
import booksData from '../data/books.json';

const books: Book[] = booksData as Book[];

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-text mb-2">Каталог книг</h2>
        <p className="text-text-secondary">Выберите книгу, по которой хотите пройти тест</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {books.length === 0 && (
        <div className="text-center py-20 text-text-muted">
          <p className="text-lg">Пока нет доступных книг</p>
        </div>
      )}
    </div>
  );
}
