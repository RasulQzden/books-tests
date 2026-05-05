export interface Book {
  id: string;
  title: string;
  titleArabic?: string;
  author: string;
  authorArabic?: string;
  description: string;
  descriptionFull?: string;
  coverImage?: string;
  pdfFile?: string;
  totalQuestions: number;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  tags: string[];
  passingScore: number;
  estimatedTime: number;
}
