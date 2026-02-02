import MovieTabs from '../components/MovieTabs';
import { getPopularMovies, getTopRatedMovies, getTrendingMovies } from '../lib/tmdb';

export const revalidate = 3600; // Revalidate every hour

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
}

export default async function Home() {
  let popularMovies: Movie[] = [];
  let topRatedMovies: Movie[] = [];
  let trendingMovies: Movie[] = [];
  let error: string | null = null;

  try {
    const [popularData, topRatedData, trendingData] = await Promise.all([
      getPopularMovies(),
      getTopRatedMovies(),
      getTrendingMovies(),
    ]);

    popularMovies = popularData.results || [];
    topRatedMovies = topRatedData.results || [];
    trendingMovies = trendingData.results || [];
  } catch (err) {
    error = 'Failed to load movies. Please make sure you have added your TMDB API key to .env.local';
  }

  return (
    <main className="bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Movies</h1>
          <p className="text-gray-400">Discover movies in different categories</p>
        </div>

        <MovieTabs
          popularMovies={popularMovies}
          topRatedMovies={topRatedMovies}
          trendingMovies={trendingMovies}
          error={error}
        />
      </div>
    </main>
  );
}
