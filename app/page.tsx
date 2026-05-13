import HeroSection from "@/components/HeroSection";
import HomeClientSection from "@/components/HomeClientSection";
import Navbar from "@/components/Navbar";

async function getMovies(query = "marvel") {
  const apiKey = "f1def80d";
  const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}&type=movie`);
  const data = await res.json();
  return data.Search || [];
}

async function getSeries(query = "marvel") {
  const apiKey = "f1def80d";
  const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}&type=series`);
  const data = await res.json();
  return data.Search || [];
}

export default async function Home() {
  const [movies, series] = await Promise.all([
    getMovies("marvel"),
    getSeries("marvel")
  ]);

  const featured = movies[0] || series[0];

  return (
    <div className="min-h-screen flex flex-col bg-background text-white selection:bg-primary selection:text-white">
      <Navbar />
      
      <main className="flex-grow pb-20">
        {/* Hero Section */}
        {featured && <HeroSection featured={featured} />}

        {/* Client Sections (Grid + Modals) */}
        <HomeClientSection movies={movies} series={series} />

        <div className="container mx-auto px-6 pt-10">
          <footer className="pt-20 border-t border-white/5 flex flex-col items-center space-y-6">
            <div className="flex items-center gap-6 text-gray-500 text-xs font-bold tracking-[0.3em] uppercase">
              <span className="hover:text-white cursor-pointer transition-colors">Términos</span>
              <span className="hover:text-white cursor-pointer transition-colors">Privacidad</span>
              <span className="hover:text-white cursor-pointer transition-colors">Ayuda</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <p className="text-gray-600 text-[10px] font-bold tracking-widest uppercase">
                © 2026 PELIFLIX INTEGRACIÓN • SSR & CSR
              </p>
              <span className="px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded-full text-[9px] font-black tracking-widest uppercase">
                Estado: SSR Activo
              </span>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
