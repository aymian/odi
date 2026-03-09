import { Card, CardMedia, CardContent, Typography, Box, Badge, Button } from '@mui/material';
import { useNavigate } from 'react-router';
import { Play, Plus, Star } from 'lucide-react';

import type { Movie } from '../types';

interface MovieCardProps {
    movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
    const navigate = useNavigate();
    const imageUrl = movie.posterUrl || movie.image || movie.poster;

    return (
        <Card
            onClick={() => navigate(`/movie/${movie.id}`)}
            sx={{
                position: 'relative',
                width: { xs: 200, md: 240 },
                height: { xs: 300, md: 360 },
                borderRadius: '8px',
                cursor: 'pointer',
                overflow: 'hidden',
                '&:hover .movie-overlay': {
                    opacity: 1,
                    transform: 'translateY(0)',
                }
            }}
        >
            <CardMedia
                component="img"
                height="100%"
                image={imageUrl}
                alt={movie.title}
                sx={{ borderRadius: '8px', mb: 0, objectFit: 'cover' }}
            />
            {movie.isOriginal && (
                <Badge
                    sx={{ position: 'absolute', top: 12, left: 12, '& .MuiBadge-badge': { backgroundColor: '#FF2D2D', color: '#FFFFFF', fontWeight: 600, px: 1 } }}
                    badgeContent="ODI ORIGINAL"
                />
            )}

            <Box
                className="movie-overlay"
                sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(to top, #0A0A0A 0%, rgba(10, 10, 10, 0.95) 70%, transparent 100%)',
                    p: 2.5,
                    opacity: 0,
                    transform: 'translateY(10px)',
                    transition: 'all 0.3s ease-in-out',
                    maxHeight: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end'
                }}
            >
                <Typography variant="h6" sx={{ fontSize: '16px', fontWeight: 800, mb: 0.5, color: '#FFFFFF' }}>
                    {movie.title}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Star size={12} color="#F59E0B" fill="#F59E0B" />
                    <Typography variant="body2" sx={{ fontSize: '12px', color: '#F59E0B', fontWeight: 700 }}>
                        {movie.rating}
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '12px', color: '#A1A1AA' }}>
                        {movie.year}
                    </Typography>
                </Box>
                {movie.description && (
                    <Typography
                        variant="body2"
                        sx={{
                            fontSize: '11px',
                            color: '#D4D4D8',
                            mb: 2,
                            lineHeight: 1.4,
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                        }}
                    >
                        {movie.description}
                    </Typography>
                )}
                <Button
                    variant="contained"
                    size="small"
                    fullWidth
                    onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = '/start-trial';
                    }}
                    sx={{
                        fontSize: '11px',
                        fontWeight: 700,
                        py: 0.8,
                        background: '#FF2D2D',
                        '&:hover': { background: '#E60000' }
                    }}
                >
                    Start Free Trial
                </Button>
            </Box>
        </Card>
    );
};

export default MovieCard;
