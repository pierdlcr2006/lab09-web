'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: 'Inicio (SSR)', href: '/' },
    { name: 'Búsqueda (CSR)', href: '/search' },
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-[100] glass px-8 py-5 flex items-center justify-between">
      <Link href="/" className="text-3xl font-black text-primary tracking-tighter hover:scale-105 transition-transform active:scale-95">
        PELI<span className="text-white">FLIX</span>
      </Link>
      
      <div className="flex items-center gap-10">
        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs font-black uppercase tracking-widest transition-all hover:text-primary ${
                pathname === link.href 
                  ? 'text-primary border-b-2 border-primary pb-1' 
                  : 'text-gray-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        
        <div className="flex items-center gap-4 border-l border-white/10 pl-6">
          <button className="text-gray-400 hover:text-white transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-[10px] font-black text-white">
            P
          </div>
        </div>
      </div>
    </nav>
  );
}
