import { useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getQuizResultById } from '../utils/storage';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export default function CertificatePage() {
  const { resultId } = useParams<{ resultId: string }>();
  const certificateRef = useRef<HTMLDivElement>(null);
  const result = resultId ? getQuizResultById(resultId) : undefined;

  if (!result || !result.passed) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-text mb-4">Сертификат недоступен</h2>
        <p className="text-text-secondary mb-6">Сертификат выдаётся при результате от 85%</p>
        <Link to="/" className="text-primary-600 dark:text-primary-400 hover:underline">Вернуться к каталогу</Link>
      </div>
    );
  }

  const date = new Date(result.date).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const downloadPNG = async () => {
    if (!certificateRef.current) return;
    const canvas = await html2canvas(certificateRef.current, { scale: 2, useCORS: true });
    const link = document.createElement('a');
    link.download = `certificate-${result.bookTitle}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const downloadPDF = async () => {
    if (!certificateRef.current) return;
    const canvas = await html2canvas(certificateRef.current, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('landscape', 'mm', 'a4');
    const width = pdf.internal.pageSize.getWidth();
    const height = pdf.internal.pageSize.getHeight();
    pdf.addImage(imgData, 'PNG', 0, 0, width, height);
    pdf.save(`certificate-${result.bookTitle}.pdf`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to={`/results/${result.id}`} className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:text-primary-700 text-sm mb-6 no-underline">
        &larr; Назад к результатам
      </Link>

      {/* Certificate Preview */}
      <div className="overflow-x-auto mb-6">
        <div
          ref={certificateRef}
          className="mx-auto"
          style={{
            width: '800px',
            height: '566px',
            background: 'linear-gradient(135deg, #f0fdf4 0%, #fefbf3 50%, #f0fdf4 100%)',
            position: 'relative',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          {/* Decorative border */}
          <div style={{
            position: 'absolute',
            inset: '12px',
            border: '3px solid #166534',
            borderRadius: '8px',
          }}>
            <div style={{
              position: 'absolute',
              inset: '4px',
              border: '1px solid #86efac',
              borderRadius: '6px',
            }} />
          </div>

          {/* Corner ornaments */}
          {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((pos) => (
            <div
              key={pos}
              style={{
                position: 'absolute',
                width: '60px',
                height: '60px',
                border: '2px solid #fbbf24',
                borderRadius: pos.includes('top-left') || pos.includes('bottom-right') ? '0 0 60px 0' : '0 0 0 60px',
                ...(pos.includes('top') ? { top: '20px' } : { bottom: '20px' }),
                ...(pos.includes('left') ? { left: '20px' } : { right: '20px' }),
                borderTop: pos.includes('bottom') ? 'none' : undefined,
                borderBottom: pos.includes('top') ? 'none' : undefined,
                borderLeft: pos.includes('right') ? 'none' : undefined,
                borderRight: pos.includes('left') ? 'none' : undefined,
              }}
            />
          ))}

          {/* Content */}
          <div style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            padding: '40px 60px',
            textAlign: 'center',
          }}>
            {/* Gold line */}
            <div style={{ width: '120px', height: '2px', background: '#fbbf24', marginBottom: '16px' }} />

            <h1 style={{
              fontSize: '28px',
              fontWeight: 700,
              color: '#166534',
              margin: '0 0 4px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}>
              Сертификат
            </h1>
            <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 24px' }}>
              об успешном прохождении теста
            </p>

            <p style={{ fontSize: '13px', color: '#9ca3af', margin: '0 0 8px' }}>по книге</p>
            <h2 style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#14532d',
              margin: '0 0 8px',
            }}>
              {result.bookTitle}
            </h2>

            <div style={{ width: '80px', height: '1px', background: '#d1d5db', margin: '16px 0' }} />

            <div style={{ display: 'flex', gap: '40px', marginBottom: '16px' }}>
              <div>
                <p style={{ fontSize: '28px', fontWeight: 700, color: '#166534', margin: 0 }}>{result.percentage}%</p>
                <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>результат</p>
              </div>
              <div>
                <p style={{ fontSize: '28px', fontWeight: 700, color: '#166534', margin: 0 }}>
                  {result.correctAnswers}/{result.totalQuestions}
                </p>
                <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>верных ответов</p>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 4px' }}>{date}</p>

            {/* Gold line */}
            <div style={{ width: '120px', height: '2px', background: '#fbbf24', marginTop: '16px' }} />

            <p style={{ fontSize: '10px', color: '#d1d5db', margin: '12px 0 0', letterSpacing: '1px' }}>
              ID: {result.id}
            </p>
          </div>
        </div>
      </div>

      {/* Download buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={downloadPNG}
          className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl cursor-pointer border-0 transition-colors"
        >
          Скачать PNG
        </button>
        <button
          onClick={downloadPDF}
          className="px-8 py-3 bg-gold-500 hover:bg-gold-600 text-white font-bold rounded-xl cursor-pointer border-0 transition-colors"
        >
          Скачать PDF
        </button>
      </div>
    </div>
  );
}
