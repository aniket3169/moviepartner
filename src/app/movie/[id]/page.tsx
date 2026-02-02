import Link from 'next/link';
import Image from 'next/image';
import { getMovieDetails, getImageUrl } from '../../../lib/tmdb';

export const revalidate = 3600;

interface MovieDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  runtime: number;
  budget: number;
  revenue: number;
  genres: Array<{ id: number; name: string }>;
}

export default async function MovieDetailsPage({
  params,
}: MovieDetailsPageProps) {
  let movie: MovieDetails | null = null;
  let error: string | null = null;

  try {
    const resolvedParams = await params;
    movie = await getMovieDetails(parseInt(resolvedParams.id));
  } catch (err) {
    error = 'Failed to load movie details';
  }

  if (error || !movie) {
    return (
      <main className="bg-gray-900 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <Link href="/">
            <button className="mb-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              ← Back to Movies
            </button>
          </Link>
          <div className="bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded">
            {error || 'Movie not found'}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-gray-900 min-h-screen">
      {/* Backdrop */}
      {movie.backdrop_path && (
        <div className="relative h-96 w-full overflow-hidden">
          <Image
            src={getImageUrl(movie.backdrop_path, 'w1280')}
            alt={movie.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900"></div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <Link href="/">
          <button className="mb-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            ← Back to Movies
          </button>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 -mt-48 relative z-10">
          {/* Poster */}
          <div className="flex justify-center md:justify-start">
            {movie.poster_path ? (
              <Image
                src={getImageUrl(movie.poster_path)}
                alt={movie.title}
                width={500}
                height={750}
                className="rounded-lg shadow-lg"
              />
            ) : (
              <div className="w-80 h-96 bg-gray-700 rounded-lg flex items-center justify-center">
                <span className="text-gray-400">No Image</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="md:col-span-2">
            <h1 className="text-5xl font-bold text-white mb-4">{movie.title}</h1>

            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400 text-2xl">★</span>
                <span className="text-white text-lg">{movie.vote_average.toFixed(1)}</span>
                <span className="text-gray-400">({movie.vote_count.toLocaleString()} votes)</span>
              </div>
              {movie.release_date && (
                <div className="text-gray-400">
                  Release Date: {new Date(movie.release_date).toLocaleDateString()}
                </div>
              )}
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className="mb-6">
                <h3 className="text-gray-400 text-sm uppercase mb-2">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="bg-gray-800 text-white px-3 py-1 rounded-full text-sm"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {movie.runtime > 0 && (
              <div className="mb-6">
                <h3 className="text-gray-400 text-sm uppercase mb-1">Runtime</h3>
                <p className="text-white">{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m</p>
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-gray-400 text-sm uppercase mb-2">Overview</h3>
              <p className="text-gray-200 leading-relaxed">{movie.overview}</p>
            </div>

            {movie.budget > 0 && (
              <div className="mb-4">
                <h3 className="text-gray-400 text-sm uppercase mb-1">Budget</h3>
                <p className="text-white">${movie.budget.toLocaleString()}</p>
              </div>
            )}

            {movie.revenue > 0 && (
              <div className="mb-4">
                <h3 className="text-gray-400 text-sm uppercase mb-1">Revenue</h3>
                <p className="text-white">${movie.revenue.toLocaleString()}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
