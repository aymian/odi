import React, { useRef, useEffect } from 'react';
import { Box, Typography, Container, IconButton } from '@mui/material';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import type { Movie } from '../types';

interface MovieRowProps {
    title: string;
    movies: Movie[];
}

const MovieRow: React.FC<MovieRowProps> = ({ title, movies }) => {
    const rowRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(rowRef.current, {
                scrollTrigger: {
                    trigger: rowRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: 'power4.out',
            });
        }, rowRef);

        return () => ctx.revert();
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = direction === 'left' ? -300 : 300;
            scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <Box ref={rowRef} sx={{ mb: 6, position: 'relative' }}>
            <Container maxWidth="xl" sx={{ mb: 2 }}>
                <Typography variant="h2" sx={{ fontSize: '24px', fontWeight: 700, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                    {title}
                </Typography>
            </Container>

            <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                <IconButton
                    onClick={() => scroll('left')}
                    sx={{
                        position: 'absolute',
                        left: 20,
                        top: '50%',
                        zIndex: 10,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        color: '#FFFFFF',
                        transform: 'translateY(-50%)'
                    }}
                >
                    <ChevronLeft />
                </IconButton>

                <Box
                    ref={scrollContainerRef}
                    sx={{
                        display: 'flex',
                        gap: 2,
                        overflowX: 'auto',
                        px: { xs: 2, md: 8 },
                        pb: 4,
                        '&::-webkit-scrollbar': { display: 'none' },
                        msOverflowStyle: 'none',
                        scrollbarWidth: 'none',
                    }}
                >
                    {movies.map((movie, index) => (
                        <Box key={index} sx={{ flexShrink: 0 }}>
                            <MovieCard movie={movie} />
                        </Box>
                    ))}
                </Box>

                <IconButton
                    onClick={() => scroll('right')}
                    sx={{
                        position: 'absolute',
                        right: 20,
                        top: '50%',
                        zIndex: 10,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        color: '#FFFFFF',
                        transform: 'translateY(-50%)'
                    }}
                >
                    <ChevronRight />
                </IconButton>
            </Box>
        </Box>
    );
};

export default MovieRow;
