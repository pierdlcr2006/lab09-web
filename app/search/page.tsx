'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import MovieCard from '@/components/MovieCard';
import Modal from '@/components/Modal';
import MovieDetails from '@/components/MovieDetails';

export default function SearchPage() {
  const [query, setQuery] = useState('Suits');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const apiKey = "f1def80d";

  // Fetch movies based on search query (CSR)
  useEffect(() => {
    const fetchMovies = async () => {
      if (query.trim().length < 3) {
        setMovies([]);
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`);
        const data = await res.json();
        if (data.Response === 'True') {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchMovies, 500);
    return () => clearTimeout(timer);
  }, [query]);

  // Fetch movie details when a card is clicked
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

  // Fetch movie details when a card is clicked

  // ... (existing useEffects)

  return (
    <div className="min-h-screen flex flex-col bg-background text-white">
      <Navbar />

      <main className="flex-grow container mx-auto px-6 pt-32 pb-12">
        <header className="mb-12">
          <div className="mb-8">
            <h1 className="text-4xl font-black tracking-tight mb-2">
              EXPLORAR <span className="text-primary">CATÁLOGO</span>
            </h1>
            <p className="text-gray-500 text-sm">Busca películas y series en tiempo real y haz clic para ver detalles.</p>
          </div>

          <div className="relative max-w-2xl group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Busca por título (ej. Batman, Avengers, Inception...)"
              className="w-full bg-secondary border border-white/10 rounded-2xl py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-lg"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {loading && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </div>
        </header>

        {movies.length > 0 ? (
          <section className="space-y-8">
            <header className="flex items-center justify-between border-b border-white/5 pb-4">
               <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                Resultados para <span className="text-white italic">"{query}"</span>
              </h2>
              <span className="text-[10px] text-gray-500 font-mono">{movies.length} encontrados</span>
            </header>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {movies.map((movie: any) => (
                <MovieCard 
                  key={movie.imdbID} 
                  movie={movie} 
                  onClick={() => setSelectedMovieId(movie.imdbID)}
                />
              ))}
            </div>
          </section>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            {!loading && query.length >= 3 && (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xl font-medium">No encontramos resultados para "{query}"</p>
              </>
            )}
            {!loading && query.length < 3 && (
              <p className="text-xl font-medium">Empieza a escribir para buscar...</p>
            )}
          </div>
        )}

        <footer className="mt-20 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
          <div className="flex justify-center gap-4">
            <span className="px-2 py-1 bg-blue-500/10 text-blue-500 border border-blue-500/20 rounded text-[10px] font-bold uppercase tracking-wider">Modo: CSR Client Side</span>
          </div>
        </footer>
      </main>

      <Modal isOpen={!!selectedMovieId} onClose={() => setSelectedMovieId(null)}>
        <MovieDetails movie={selectedMovie} loading={loadingDetail} />
      </Modal>
    </div>
  );
}
