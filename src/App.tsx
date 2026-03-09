import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';

// Pages
import HomePage from './pages/HomePage';
import TrialSignup from './pages/TrialSignup';
import OnboardingPage from './pages/OnboardingPage';
import MovieDetailsPage from './pages/MovieDetailsPage';

import type { Movie } from './types';
import { fetchTMDB, formatMovie } from './lib/tmdb';
import { db } from './firebase';
import { collection, getDocs } from 'firebase/firestore';

const App: React.FC = () => {
  const [movieData, setMovieData] = useState<{
    trending: Movie[];
    topRated: Movie[];
    popular: Movie[];
    originals: Movie[];
  }>({
    trending: [],
    topRated: [],
    popular: [],
    originals: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trending, topRated, popular, snap] = await Promise.all([
          fetchTMDB('/trending/movie/day'),
          fetchTMDB('/movie/top_rated'),
          fetchTMDB('/movie/popular'),
          getDocs(collection(db, "movies"))
        ]);

        const odiOriginals = snap.docs.map(d => ({
          id: d.id,
          ...d.data(),
          isOriginal: true
        })) as Movie[];

        setMovieData({
          trending: trending.results.slice(0, 15).map(formatMovie),
          topRated: topRated.results.slice(0, 15).map(formatMovie),
          popular: popular.results.slice(0, 15).map(formatMovie),
          originals: odiOriginals
        });
        setError(null);
      } catch (err) {
        console.error('TMDB Error:', err);
        setError('Error connecting to the movie catalog.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                movieData={movieData}
                loading={loading}
                error={error}
              />
            }
          />
          <Route path="/start-trial" element={<TrialSignup />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
