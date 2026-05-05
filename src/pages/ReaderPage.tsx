import { useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import type { Book } from '../types/book';
import booksData from '../data/books.json';
import { getReadingProgress, saveReadingProgress } from '../utils/reading';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const books: Book[] = booksData as Book[];

export default function ReaderPage() {
  const { bookId } = useParams<{ bookId: string }>();
  const book = books.find((b) => b.id === bookId);
  const savedProgress = bookId ? getReadingProgress(bookId) : null;

  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(savedProgress?.currentPage || 1);
  const [scale, setScale] = useState(1.0);

  const onDocumentLoadSuccess = useCallback(({ numPages: total }: { numPages: number }) => {
    setNumPages(total);
    if (bookId) {
      saveReadingProgress(bookId, pageNumber, total);
    }
  }, [bookId, pageNumber]);

  const goToPage = (page: number) => {
    const newPage = Math.max(1, Math.min(page, numPages || 1));
    setPageNumber(newPage);
    if (bookId) {
      saveReadingProgress(bookId, newPage, numPages);
    }
  };

  if (!book || !book.pdfFile) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-text mb-4">Книга не найдена</h2>
        <Link to="/" className="text-primary-600 dark:text-primary-400 hover:underline">Вернуться к каталогу</Link>
      </div>
    );
  }

  const progress = numPages ? Math.round((pageNumber / numPages) * 100) : 0;

  return (
    <div className="flex flex-col h-[calc(100vh-57px)]">
      {/* Top bar */}
      <div className="bg-surface border-b border-border px-4 py-2 flex items-center justify-between shrink-0">
        <Link to={`/book/${book.id}`} className="text-sm text-primary-600 dark:text-primary-400 no-underline hover:underline">
          &larr; {book.title}
        </Link>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setScale((s) => Math.max(0.5, s - 0.1))}
              className="w-8 h-8 rounded-lg bg-surface-secondary hover:bg-border flex items-center justify-center cursor-pointer border border-border text-text text-lg font-bold"
            >
              -
            </button>
            <span className="text-xs text-text-muted w-12 text-center">{Math.round(scale * 100)}%</span>
            <button
              onClick={() => setScale((s) => Math.min(2, s + 0.1))}
              className="w-8 h-8 rounded-lg bg-surface-secondary hover:bg-border flex items-center justify-center cursor-pointer border border-border text-text text-lg font-bold"
            >
              +
            </button>
          </div>
          {numPages && (
            <span className="text-xs text-text-muted">{progress}% прочитано</span>
          )}
        </div>
      </div>

      {/* PDF content */}
      <div className="flex-1 overflow-auto bg-surface-secondary flex justify-center py-4">
        <Document
          file={book.pdfFile}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
            </div>
          }
          error={
            <div className="text-center py-20 text-text-muted">
              <p>Не удалось загрузить PDF</p>
            </div>
          }
        >
          <Page
            pageNumber={pageNumber}
            scale={scale}
            className="shadow-2xl rounded-lg overflow-hidden"
          />
        </Document>
      </div>

      {/* Bottom navigation */}
      <div className="bg-surface border-t border-border px-4 py-3 flex items-center justify-between shrink-0">
        <button
          onClick={() => goToPage(pageNumber - 1)}
          disabled={pageNumber <= 1}
          className="px-4 py-2 rounded-lg bg-surface-secondary hover:bg-border text-text text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer border border-border transition-all"
        >
          &larr; Назад
        </button>

        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={numPages || 1}
            value={pageNumber}
            onChange={(e) => goToPage(Number(e.target.value))}
            className="w-14 text-center py-1 px-2 rounded-lg border border-border bg-surface text-text text-sm"
          />
          <span className="text-sm text-text-muted">/ {numPages || '...'}</span>
        </div>

        <button
          onClick={() => goToPage(pageNumber + 1)}
          disabled={pageNumber >= (numPages || 1)}
          className="px-4 py-2 rounded-lg bg-surface-secondary hover:bg-border text-text text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer border border-border transition-all"
        >
          Далее &rarr;
        </button>
      </div>
    </div>
  );
}
