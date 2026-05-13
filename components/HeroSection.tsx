'use client';

import { useState } from 'react';
import Modal from './Modal';
import MovieDetails from './MovieDetails';

interface HeroSectionProps {
  featured: any;
}

export default function HeroSection({ featured }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const apiKey = "f1def80d";

  const fetchDetail = async () => {
    setShowDetail(true);
    if (selectedMovie) return;

    setLoadingDetail(true);
    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${featured.imdbID}&plot=full`);
      const data = await res.json();
      setSelectedMovie(data);
    } catch (error) {
      console.error('Error fetching hero details:', error);
    } finally {
      setLoadingDetail(false);
    }
  };

  const posterUrl = !imageError && featured.Poster !== 'N/A' 
    ? featured.Poster 
    : 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=2000';

  return (
    <>
      <section className="relative h-[80vh] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={posterUrl} 
            alt={featured.Title}
            className="w-full h-full object-cover opacity-40 scale-105 animate-pulse-slow"
            onError={() => setImageError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-6 space-y-8 animate-fade-in">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] rounded">
                Tendencia
              </span>
              <span className="text-gray-400 text-sm font-bold tracking-widest uppercase">
                {featured.Year} • {featured.Type}
              </span>
            </div>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter max-w-5xl leading-[0.9] drop-shadow-2xl">
              {featured.Title}
            </h1>
          </div>

          <p className="text-gray-300 max-w-2xl text-lg md:text-xl font-medium leading-relaxed drop-shadow-md">
            Disfruta de la mejor calidad visual y sonora con nuestra selección curada de Marvel. Renderizado en el servidor para una velocidad inigualable.
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={fetchDetail}
              className="px-10 py-4 bg-white text-black font-black rounded-xl hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-3 active:scale-95 shadow-xl shadow-white/5"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              VER AHORA
            </button>
            <button 
              onClick={fetchDetail}
              className="px-10 py-4 bg-white/5 text-white font-black rounded-xl hover:bg-white/10 transition-all border border-white/10 backdrop-blur-xl flex items-center gap-3 active:scale-95"
            >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              MÁS INFO
            </button>
          </div>
        </div>
      </section>

      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)}>
        <MovieDetails movie={selectedMovie} loading={loadingDetail} />
      </Modal>
    </>
  );
}
