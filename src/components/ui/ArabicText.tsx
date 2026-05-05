interface ArabicTextProps {
  children: React.ReactNode;
  block?: boolean;
  className?: string;
}

export default function ArabicText({ children, block, className = '' }: ArabicTextProps) {
  if (block) {
    return (
      <blockquote
        dir="rtl"
        lang="ar"
        className={`arabic-text bg-primary-50 dark:bg-primary-900/30 border-r-4 border-primary-500 px-4 py-3 my-3 rounded-l-lg text-xl text-primary-900 dark:text-primary-200 ${className}`}
      >
        {children}
      </blockquote>
    );
  }

  return (
    <span dir="rtl" lang="ar" className={`arabic-text text-lg ${className}`}>
      {children}
    </span>
  );
}
