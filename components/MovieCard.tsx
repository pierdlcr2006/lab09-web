'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface MovieCardProps {
  movie: {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
  };
  onClick?: () => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  const [imageError, setImageError] = useState(false);
  const hasPoster = movie.Poster && movie.Poster !== 'N/A' && !imageError;

  return (
    <div 
      className="movie-card-shadow cursor-pointer bg-secondary/50 border border-white/5 rounded-xl overflow-hidden group flex flex-col h-full"
      onClick={onClick}
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-neutral-900">
        {hasPoster ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="object-cover w-full h-full transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full relative">
            <img 
              src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=500" 
              className="w-full h-full object-cover opacity-20 grayscale"
              alt="No poster"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Sin Póster</span>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <div className="flex items-center gap-2 mb-1">
             <span className="px-1.5 py-0.5 bg-primary text-[8px] font-black rounded text-white uppercase tracking-tighter">
              {movie.Type}
            </span>
            <span className="text-white/70 text-[10px] font-medium">{movie.Year}</span>
          </div>
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col justify-between">
        <h3 className="text-sm font-bold text-white group-hover:text-primary transition-colors line-clamp-2 leading-snug">
          {movie.Title}
        </h3>
        <div className="mt-2 flex items-center justify-between opacity-50 group-hover:opacity-100 transition-opacity">
           <span className="text-[10px] text-gray-400 font-mono">ID: {movie.imdbID.substring(0, 8)}</span>
           <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
