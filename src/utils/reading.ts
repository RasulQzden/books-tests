export interface ReadingProgress {
  bookId: string;
  currentPage: number;
  totalPages: number | null;
  lastRead: string;
}

const READING_KEY = 'reading_progress';

function getAllProgress(): Record<string, ReadingProgress> {
  try {
    const data = localStorage.getItem(READING_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

export function getReadingProgress(bookId: string): ReadingProgress | null {
  return getAllProgress()[bookId] || null;
}

export function saveReadingProgress(bookId: string, currentPage: number, totalPages: number | null): void {
  const all = getAllProgress();
  all[bookId] = {
    bookId,
    currentPage,
    totalPages,
    lastRead: new Date().toISOString(),
  };
  localStorage.setItem(READING_KEY, JSON.stringify(all));
}

export function getAllReadingProgress(): ReadingProgress[] {
  return Object.values(getAllProgress());
}
