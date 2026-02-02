'use client';

import { useState } from 'react';
import MovieCard from './MovieCard';

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
}

interface MovieTabsProps {
  popularMovies: Movie[];
  topRatedMovies: Movie[];
  trendingMovies: Movie[];
  error: string | null;
}

export default function MovieTabs({
  popularMovies,
  topRatedMovies,
  trendingMovies,
  error,
}: MovieTabsProps) {
  const [activeTab, setActiveTab] = useState<'popular' | 'topRated' | 'trending'>('popular');

  const tabs = [
    { id: 'popular', label: 'Popular', movies: popularMovies },
    { id: 'topRated', label: 'Top Rated', movies: topRatedMovies },
    { id: 'trending', label: 'Trending', movies: trendingMovies },
  ] as const;

  const currentMovies = tabs.find((tab) => tab.id === activeTab)?.movies || [];

  return (
    <div>
      {/* Tabs */}
      <div className="mb-8 flex gap-4 border-b border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 font-semibold transition-colors ${
              activeTab === tab.id
                ? 'border-b-2 border-blue-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {error ? (
        <div className="bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {currentMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              posterPath={movie.poster_path}
              releaseDate={movie.release_date}
              voteAverage={movie.vote_average}
            />
          ))}
        </div>
      )}

      {currentMovies.length === 0 && !error && (
        <div className="text-center text-gray-400">
          <p>No movies found</p>
        </div>
      )}
    </div>
  );
}
