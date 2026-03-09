import { Box, Typography, Container, Button } from '@mui/material';
import { useNavigate } from 'react-router';
import { Play } from 'lucide-react';
import type { Movie } from '../types';

interface OriginalsProps {
    movie?: Movie;
}

const Originals: React.FC<OriginalsProps> = ({ movie }) => {
    const navigate = useNavigate();
    const imageUrl = movie?.posterUrl || movie?.poster || movie?.image || "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=2025";
    const title = movie?.title || "The Last Ronin";
    const desc = (movie as any)?.description || "A masterless samurai wanders the desolate lands of post-apocalyptic Japan, seeking redemption for a past he can't outrun. An ODI Original cinematic masterpiece.";

    return (
        <Box sx={{ py: 10, backgroundColor: '#0A0A0A' }}>
            <Container maxWidth="xl">
                <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
                    ODI Originals
                </Typography>
                <Typography variant="body2" sx={{ color: '#A1A1AA', mb: 6 }}>
                    Exclusive films and series only available on ODI.
                </Typography>

                <Box
                    sx={{
                        height: '600px',
                        width: '100%',
                        borderRadius: '16px',
                        backgroundImage: `linear-gradient(to top, rgba(10, 10, 10, 1) 0%, rgba(10, 10, 10, 0.2) 50%, rgba(10, 10, 10, 0.4) 100%), url("${imageUrl}")`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                        p: { xs: 3, md: 6 },
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                    }}
                >
                    <Box sx={{ position: 'relative', zIndex: 2 }}>
                        <Box sx={{ backgroundColor: '#FF2D2D', display: 'inline-block', px: 2, py: 0.5, borderRadius: '4px', mb: 2 }}>
                            <Typography sx={{ fontWeight: 800, color: '#FFFFFF', fontSize: '12px', letterSpacing: '1px' }}>ODI ORIGINAL</Typography>
                        </Box>
                        <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '32px', md: '48px' } }}>
                            {title}
                        </Typography>
                        <Typography variant="body1" sx={{ maxWidth: '600px', mb: 4, color: '#FFFFFF', opacity: 0.9, fontSize: '18px', lineHeight: 1.6 }}>
                            {desc}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <Button
                                variant="contained"
                                startIcon={<Play size={20} fill="#FFFFFF" />}
                                onClick={() => movie?.id && navigate(`/movie/${movie.id}`)}
                                sx={{ px: 4 }}
                            >
                                Watch Original Now
                            </Button>
                            <Button
                                variant="outlined"
                                onClick={() => movie?.id && navigate(`/movie/${movie.id}`)}
                                sx={{ px: 4, color: '#FFFFFF', borderColor: 'rgba(255, 255, 255, 0.5)', '&:hover': { borderColor: '#FFFFFF', backgroundColor: 'rgba(255, 255, 255, 0.1)' } }}
                            >
                                View More Details
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Originals;
