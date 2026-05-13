'use client';

import { useState, useEffect } from 'react';
import MovieCard from './MovieCard';
import Modal from './Modal';
import MovieDetails from './MovieDetails';

interface HomeClientSectionProps {
  movies: any[];
  series: any[];
}

export default function HomeClientSection({ movies, series }: HomeClientSectionProps) {
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  
  const apiKey = "f1def80d";

  useEffect(() => {
    const fetchDetail = async () => {
      if (!selectedMovieId) {
        setSelectedMovie(null);
        return;
      }

      setLoadingDetail(true);
      try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${selectedMovieId}&plot=full`);
        const data = await res.json();
        setSelectedMovie(data);
      } catch (error) {
        console.error('Error fetching movie details:', error);
      } finally {
        setLoadingDetail(false);
      }
    };

    fetchDetail();
  }, [selectedMovieId]);

  return (
    <div className="container mx-auto px-6 -mt-20 relative z-20 space-y-20">
      {/* Movies Section */}
      <section className="space-y-8">
        <header className="flex items-end justify-between border-l-4 border-primary pl-6">
          <div className="space-y-1">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic">
              Películas <span className="text-primary">Marvel</span>
            </h2>
            <p className="text-gray-500 text-sm font-bold tracking-widest uppercase">Explora el universo cinematográfico</p>
          </div>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-6 gap-y-10">
          {movies.slice(1, 11).map((movie: any) => (
            <MovieCard 
              key={movie.imdbID} 
              movie={movie} 
              onClick={() => setSelectedMovieId(movie.imdbID)}
            />
          ))}
        </div>
      </section>

      {/* Series Section */}
      <section className="space-y-8">
         <header className="flex items-end justify-between border-l-4 border-gray-700 pl-6">
          <div className="space-y-1">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic">
              Series <span className="text-white/40">TV</span>
            </h2>
            <p className="text-gray-500 text-sm font-bold tracking-widest uppercase">Lo mejor de la pantalla chica</p>
          </div>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-6 gap-y-10">
          {series.slice(0, 6).map((item: any) => (
            <MovieCard 
              key={item.imdbID} 
              movie={item} 
              onClick={() => setSelectedMovieId(item.imdbID)}
            />
          ))}
        </div>
      </section>

      <Modal isOpen={!!selectedMovieId} onClose={() => setSelectedMovieId(null)}>
        <MovieDetails movie={selectedMovie} loading={loadingDetail} />
      </Modal>
    </div>
  );
}
