'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  onPage: (p: number) => void;
}

export default function Pagination({ page, totalPages, onPrev, onNext, onPage }: Props) {
  const clamp = Math.min(totalPages, 500); // TMDB caps at 500

  // Build page numbers to show
  const pages: (number | '...')[] = [];
  if (clamp <= 7) {
    for (let i = 1; i <= clamp; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 3) pages.push('...');
    const start = Math.max(2, page - 1);
    const end = Math.min(clamp - 1, page + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (page < clamp - 2) pages.push('...');
    pages.push(clamp);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-14">
      <button
        onClick={onPrev}
        disabled={page === 1}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 text-sm font-mono text-[#e9bcb6] hover:border-[#e50914]/40 hover:text-[#ffb4aa] disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95 bg-[#1c1b1b]"
      >
        <ChevronLeft size={16} /> Prev
      </button>

      <div className="flex items-center gap-1">
        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`dots-${i}`} className="w-8 text-center text-[#af8782] text-sm font-mono">…</span>
          ) : (
            <button
              key={p}
              onClick={() => onPage(p as number)}
              className={`w-9 h-9 rounded-lg text-sm font-mono transition-all active:scale-95 ${
                page === p
                  ? 'bg-[#e50914] text-white font-bold shadow-lg shadow-red-900/30'
                  : 'text-[#af8782] hover:bg-[#2a2a2a] hover:text-[#e5e2e1]'
              }`}
            >
              {p}
            </button>
          )
        )}
      </div>

      <button
        onClick={onNext}
        disabled={page >= clamp}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 text-sm font-mono text-[#e9bcb6] hover:border-[#e50914]/40 hover:text-[#ffb4aa] disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95 bg-[#1c1b1b]"
      >
        Next <ChevronRight size={16} />
      </button>
    </div>
  );
}
