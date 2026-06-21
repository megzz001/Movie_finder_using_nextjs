'use client';
import { Film, Heart, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useFavorites } from '@/hooks/useFavorites';

export default function Header() {
  const path = usePathname();
  const { favorites } = useFavorites();

  return (
    <header className="fixed top-0 w-full z-40 bg-[#131313]/80 backdrop-blur-xl border-b border-white/8 h-16">
      <div className="max-w-7xl mx-auto px-5 md:px-16 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Film size={22} className="text-[#e50914]" />
          <span className="text-lg font-black tracking-tighter text-white font-mono uppercase">
            Cinephilia
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-mono transition-all ${path === '/' ? 'text-[#e50914] bg-[#e50914]/10' : 'text-[#af8782] hover:text-[#e5e2e1]'
              }`}
          >
            <Search size={14} /> Browse
          </Link>
          <Link
            href="/favorites"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-mono transition-all relative ${path === '/favorites' ? 'text-[#e50914] bg-[#e50914]/10' : 'text-[#af8782] hover:text-[#e5e2e1]'
              }`}
          >
            <Heart size={14} /> Favorites
            {favorites.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#e50914] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {favorites.length > 9 ? '9+' : favorites.length}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
