import React from 'react';
import { Box, CircularProgress, Container, Typography } from '@mui/material';

// Layout Components
import Header from '../components/Header';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import Features from '../components/Features';
import Devices from '../components/Devices';
import Originals from '../components/Originals';
import SocialProof from '../components/SocialProof';
import HowItWorks from '../components/HowItWorks';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

import type { Movie } from '../types';

interface HomePageProps {
    movieData: {
        trending: Movie[];
        topRated: Movie[];
        popular: Movie[];
        originals: Movie[];
    };
    loading: boolean;
    error: string | null;
}

import { BrowseSkeleton } from '../components/Skeletons';
import gsap from 'gsap';

const HomePage: React.FC<HomePageProps> = ({ movieData, loading, error }) => {
    const mainRef = React.useRef<HTMLDivElement>(null);
    const heroMovie = movieData.trending[0];
    const originalMovie = movieData.originals[0] || movieData.trending[5];

    React.useEffect(() => {
        if (!loading && mainRef.current) {
            gsap.fromTo(mainRef.current,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
            );
        }
    }, [loading]);

    if (loading) return <BrowseSkeleton />;

    return (
        <Box sx={{ backgroundColor: '#0A0A0A', minHeight: '100vh', width: '100%', overflowX: 'hidden' }}>
            <Header />

            <Box component="main" ref={mainRef}>
                <Hero movie={heroMovie} />
                <SocialProof />

                <Box sx={{ mt: -8, position: 'relative', zIndex: 10, pt: 8 }}>
                    {error && (
                        <Container maxWidth="xl" sx={{ mb: 4 }}>
                            <Typography color="error" variant="body2" sx={{ backgroundColor: 'rgba(255, 45, 45, 0.1)', p: 1, borderRadius: 1 }}>
                                ℹ️ {error}
                            </Typography>
                        </Container>
                    )}

                    <MovieRow title="Trending on ODI" movies={movieData.trending} />
                    <MovieRow title="Global Top Rated" movies={movieData.topRated} />
                    <MovieRow title="Most Popular" movies={movieData.popular} />
                </Box>

                <Features />
                <Devices />

                <Originals movie={originalMovie} />

                <Box sx={{ backgroundColor: '#0A0A0A' }}>
                    <HowItWorks />
                    <Pricing />
                    <FAQ />
                    <CTASection />
                </Box>
            </Box>

            <Footer />
        </Box>
    );
};

export default HomePage;
