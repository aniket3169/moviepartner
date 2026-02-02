# Movie App

A Next.js application that displays popular movies from TMDB API with detailed movie information pages.

## Features

- ?? Browse popular movies with beautiful card layout
- ?? View detailed information about each movie
- ?? Responsive design with Tailwind CSS
- ? Server-side rendering with Next.js
- ?? ISR (Incremental Static Regeneration) for optimized performance

## Setup

### 1. Get TMDB API Key

1. Visit [TMDB website](https://www.themoviedb.org/)
2. Sign up for a free account
3. Go to Settings > API
4. Copy your API key

### 2. Configure Environment Variables

Create a .env.local file in the root directory and add your API key:

\\\
NEXT_PUBLIC_TMDB_API_KEY=your_api_key_here
\\\

### 3. Install Dependencies

\\\ash
npm install
\\\

### 4. Run Development Server

\\\ash
npm run dev
\\\

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\\\
src/
+-- app/
¦   +-- layout.tsx          # Root layout
¦   +-- page.tsx            # Home page with movie grid
¦   +-- globals.css         # Global styles
¦   +-- movie/
¦       +-- [id]/
¦           +-- page.tsx    # Movie detail page
+-- components/
¦   +-- MovieCard.tsx       # Movie card component
+-- lib/
    +-- tmdb.ts            # TMDB API functions
\\\

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **TMDB API** - Movie data
- **Next.js Image** - Optimized image loading

## Available Scripts

- \
pm run dev\ - Start development server
- \
pm run build\ - Build for production
- \
pm start\ - Start production server
- \
pm run lint\ - Run ESLint

## Notes

- Movie images use TMDB's image API
- Pages are revalidated every hour (ISR)
- Responsive design works on mobile, tablet, and desktop
