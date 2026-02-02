import Link from 'next/link';
import Image from 'next/image';
import { getImageUrl } from '../lib/tmdb';

interface MovieCardProps {
  id: number;
  title: string;
  posterPath: string;
  releaseDate: string;
  voteAverage: number;
}

export default function MovieCard({
  id,
  title,
  posterPath,
  releaseDate,
  voteAverage,
}: MovieCardProps) {
  return (
    <Link href={`/movie/${id}`}>
      <div className="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer shadow-lg">
        {posterPath ? (
          <Image
            src={getImageUrl(posterPath)}
            alt={title}
            width={500}
            height={750}
            className="w-full h-96 object-cover"
            priority={false}
          />
        ) : (
          <div className="w-full h-96 bg-gray-700 flex items-center justify-center">
            <span className="text-gray-400">No Image</span>
          </div>
        )}
        <div className="p-4">
          <h3 className="text-white font-semibold line-clamp-2 mb-2">{title}</h3>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">
              {releaseDate ? new Date(releaseDate).getFullYear() : 'N/A'}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-yellow-400">★</span>
              <span className="text-white">{voteAverage.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
