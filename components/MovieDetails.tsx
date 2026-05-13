interface MovieDetailsProps {
  movie: any;
  loading: boolean;
}

export default function MovieDetails({ movie, loading }: MovieDetailsProps) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 space-y-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 animate-pulse">Obteniendo detalles...</p>
      </div>
    );
  }

  if (!movie) return null;

  return (
    <div className="flex flex-col md:flex-row">
      <div className="w-full md:w-1/3 aspect-[2/3] relative">
        <img 
          src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder.png'} 
          alt={movie.Title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="w-full md:w-2/3 p-6 md:p-10 space-y-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded border border-primary/30 uppercase">
              {movie.Type}
            </span>
            <span className="text-gray-400 text-sm font-medium">{movie.Year}</span>
            <span className="text-gray-400 text-sm font-medium px-2 border-l border-gray-700">{movie.Runtime}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-2">
            {movie.Title}
          </h2>
          <div className="flex items-center gap-2">
            <div className="flex items-center text-yellow-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="ml-1 font-bold text-white">{movie.imdbRating}</span>
            </div>
            <span className="text-gray-500 text-xs font-medium">({movie.imdbVotes} votos)</span>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed text-lg">
            {movie.Plot !== 'N/A' ? movie.Plot : 'No hay sinopsis disponible.'}
          </p>
          
          <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
            <div>
              <p className="text-gray-500 uppercase text-[10px] font-bold tracking-widest mb-1">Director</p>
              <p className="text-white font-medium">{movie.Director}</p>
            </div>
            <div>
              <p className="text-gray-500 uppercase text-[10px] font-bold tracking-widest mb-1">Género</p>
              <p className="text-white font-medium">{movie.Genre}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-500 uppercase text-[10px] font-bold tracking-widest mb-1">Reparto</p>
              <p className="text-white font-medium">{movie.Actors}</p>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-wrap gap-2">
          {movie.Genre.split(',').map((g: string) => (
            <span key={g} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
              {g.trim()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
