import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Chip,
    Stack,
    IconButton,
    Avatar,
    Tab,
    Tabs,
    Divider,
    Fade,
    Dialog,
    DialogContent
} from '@mui/material';
import {
    Play,
    Plus,
    Bookmark,
    Share2,
    Heart,
    Download,
    Star,
    X,
    MessageCircle,
    Info,
    Check
} from 'lucide-react';
import gsap from 'gsap';
import { fetchMovieDetails, formatMovie, formatActor } from '../lib/tmdb';
import { MovieDetailsSkeleton } from '../components/Skeletons';
import MovieRow from '../components/MovieRow';
import type { Movie, Cast } from '../types';

const MovieDetailsPage: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState<Movie | null>(null);
    const [cast, setCast] = useState<Cast[]>([]);
    const [similarMovies, setSimilarMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState(0);
    const [showTrailer, setShowTrailer] = useState(false);
    const heroRef = useRef<HTMLDivElement>(null);
    const trailerVideoRef = useRef<HTMLVideoElement>(null);
    const [isHoveringPlay, setIsHoveringPlay] = useState(false);

    useEffect(() => {
        const loadMovieData = async () => {
            if (!id) return;
            setLoading(true);
            try {
                const data = await fetchMovieDetails(id);

                // Format movie details
                const formattedMovie: Movie = {
                    ...formatMovie(data),
                    duration: data.runtime ? `${Math.floor(data.runtime / 60)}h ${data.runtime % 60}m` : 'N/A',
                    director: data.credits?.crew?.find((c: any) => c.job === 'Director')?.name || 'Unknown',
                    studio: data.production_companies?.[0]?.name || 'N/A',
                    releaseDate: data.release_date,
                    languages: data.spoken_languages?.map((l: any) => l.english_name) || [],
                    trailerUrl: data.videos?.results?.find((v: any) => v.type === 'Trailer' && v.site === 'YouTube')?.key,
                    genres: data.genres?.map((g: any) => g.name) || []
                };

                setMovie(formattedMovie);
                setCast(data.credits?.cast?.slice(0, 15).map(formatActor) || []);
                setSimilarMovies(data.similar?.results?.slice(0, 10).map(formatMovie) || []);
            } catch (error) {
                console.error("Error loading movie details:", error);
            } finally {
                setLoading(false);
            }
        };

        loadMovieData();
    }, [id]);

    useEffect(() => {
        if (!loading && movie) {
            const ctx = gsap.context(() => {
                gsap.from('.fade-in', {
                    opacity: 0,
                    y: 30,
                    stagger: 0.1,
                    duration: 0.8,
                    ease: 'power3.out'
                });

                gsap.from('.hero-bg', {
                    scale: 1.1,
                    duration: 1.5,
                    ease: 'power2.out'
                });

                gsap.from('.action-btn', {
                    scale: 0.8,
                    opacity: 0,
                    stagger: 0.05,
                    duration: 0.5,
                    delay: 0.4,
                    ease: 'back.out(1.7)'
                });
            }, heroRef);
            return () => ctx.revert();
        }
    }, [loading, movie]);

    if (loading) return <MovieDetailsSkeleton />;
    if (!movie) return <Typography>Movie not found</Typography>;

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    return (
        <Box ref={heroRef} sx={{ bgcolor: '#0A0A0A', minHeight: '100vh', color: 'white' }}>
            {/* Hero Section */}
            <Box sx={{
                position: 'relative',
                height: { xs: '70vh', md: '85vh' },
                width: '100%',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'flex-end',
                pb: 10
            }}>
                {/* Background Image / Video Preview */}
                <Box className="hero-bg" sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 0,
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(to top, #0A0A0A 10%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                        zIndex: 1
                    },
                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(to right, #0A0A0A 0%, rgba(0,0,0,0.4) 40%, transparent 100%)',
                        zIndex: 1
                    }
                }}>
                    <img
                        src={movie.backdrop || 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=1600'}
                        alt={movie.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </Box>

                <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 10 }}>
                    <Grid container spacing={4} alignItems="flex-end">
                        <Grid size={{ xs: 12, md: 8 }}>
                            <Typography
                                variant="h2"
                                className="fade-in"
                                sx={{
                                    fontWeight: 900,
                                    fontSize: { xs: '2.5rem', md: '4.5rem' },
                                    mb: 1,
                                    textShadow: '0 4px 12px rgba(0,0,0,0.5)'
                                }}
                            >
                                {movie.title}
                            </Typography>

                            <Stack direction="row" spacing={2} alignItems="center" className="fade-in" sx={{ mb: 2, color: '#A1A1AA' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#FFD700' }}>
                                    <Star size={18} fill="#FFD700" />
                                    <Typography sx={{ fontWeight: 700, color: 'white' }}>{movie.rating}</Typography>
                                </Box>
                                <Typography>{movie.year}</Typography>
                                <Chip label="4K Ultra HD" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'white', borderRadius: '4px' }} />
                                <Typography>{movie.duration}</Typography>
                                <Typography sx={{ border: '1px solid #A1A1AA', px: 1, borderRadius: '4px', fontSize: '0.8rem' }}>PG-13</Typography>
                            </Stack>

                            <Typography
                                variant="h6"
                                className="fade-in"
                                sx={{
                                    color: '#E4E4E7',
                                    mb: 4,
                                    maxWidth: '650px',
                                    fontWeight: 400,
                                    lineHeight: 1.6,
                                    display: '-webkit-box',
                                    WebkitLineClamp: 3,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden'
                                }}
                            >
                                {movie.description}
                            </Typography>

                            <Stack direction="row" spacing={2} className="fade-in">
                                <Button
                                    className="action-btn"
                                    variant="contained"
                                    size="large"
                                    startIcon={<Play fill="currentColor" />}
                                    onMouseEnter={() => setIsHoveringPlay(true)}
                                    onMouseLeave={() => setIsHoveringPlay(false)}
                                    sx={{
                                        bgcolor: 'white',
                                        color: 'black',
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: '8px',
                                        fontWeight: 800,
                                        '&:hover': { bgcolor: '#E4E4E7' }
                                    }}
                                >
                                    Play
                                </Button>
                                <Button
                                    className="action-btn"
                                    variant="contained"
                                    size="large"
                                    onClick={() => setShowTrailer(true)}
                                    startIcon={<Info />}
                                    sx={{
                                        bgcolor: 'rgba(255,255,255,0.2)',
                                        color: 'white',
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: '8px',
                                        fontWeight: 800,
                                        backdropFilter: 'blur(10px)',
                                        '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }
                                    }}
                                >
                                    Trailer
                                </Button>
                                <IconButton size="large" className="action-btn" sx={{ border: '2px solid rgba(255,255,255,0.2)', color: 'white' }}>
                                    <Plus size={24} />
                                </IconButton>
                                <IconButton size="large" className="action-btn" sx={{ border: '2px solid rgba(255,255,255,0.2)', color: 'white' }}>
                                    <Heart size={24} />
                                </IconButton>
                                <IconButton size="large" className="action-btn" sx={{ border: '2px solid rgba(255,255,255,0.2)', color: 'white' }}>
                                    <Share2 size={24} />
                                </IconButton>
                            </Stack>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Content Section */}
            <Container maxWidth="xl" sx={{ mt: { xs: 4, md: 8 }, pb: 10 }}>
                <Grid container spacing={6}>
                    {/* Left Side: Poster and Details Card */}
                    <Grid size={{ xs: 12, md: 3 }}>
                        <Box sx={{ position: 'sticky', top: 100 }}>
                            <Box sx={{
                                borderRadius: '16px',
                                overflow: 'hidden',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                '&:hover': {
                                    transform: 'scale(1.03)',
                                    boxShadow: '0 0 30px rgba(255, 45, 45, 0.3)'
                                }
                            }}>
                                <img
                                    src={movie.image || 'https://via.placeholder.com/300x450'}
                                    alt={movie.title}
                                    style={{ width: '100%', display: 'block' }}
                                />
                            </Box>

                            <Box sx={{ mt: 4, p: 3, bgcolor: '#141414', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <Typography sx={{ color: '#A1A1AA', fontSize: '14px', mb: 0.5 }}>Director</Typography>
                                <Typography sx={{ color: 'white', fontWeight: 600, mb: 2 }}>{movie.director}</Typography>

                                <Typography sx={{ color: '#A1A1AA', fontSize: '14px', mb: 0.5 }}>Studio</Typography>
                                <Typography sx={{ color: 'white', fontWeight: 600, mb: 2 }}>{movie.studio}</Typography>

                                <Typography sx={{ color: '#A1A1AA', fontSize: '14px', mb: 0.5 }}>Release Date</Typography>
                                <Typography sx={{ color: 'white', fontWeight: 600, mb: 2 }}>{movie.releaseDate ? new Date(movie.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}</Typography>

                                <Typography sx={{ color: '#A1A1AA', fontSize: '14px', mb: 0.5 }}>Languages</Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                    {movie.languages?.map(lang => (
                                        <Typography key={lang} sx={{ color: 'white', fontWeight: 600, fontSize: '14px' }}>{lang}</Typography>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    </Grid>

                    {/* Right Side: Cast, Details, Recommendations */}
                    <Grid size={{ xs: 12, md: 9 }}>
                        <Box sx={{ mb: 6 }}>
                            <Tabs
                                value={activeTab}
                                onChange={handleTabChange}
                                sx={{
                                    mb: 4,
                                    '& .MuiTabs-indicator': { bgcolor: '#FF2D2D', height: 4, borderRadius: 2 },
                                    '& .MuiTab-root': { color: '#A1A1AA', fontWeight: 700, fontSize: '1.1rem', textTransform: 'none', minWidth: 'auto', mr: 4 },
                                    '& .Mui-selected': { color: 'white !important' }
                                }}
                            >
                                <Tab label="Overview" />
                                <Tab label="Details" />
                                <Tab label="Reviews" />
                            </Tabs>

                            {activeTab === 0 && (
                                <Fade in={true} timeout={500}>
                                    <Box>
                                        <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>Genres</Typography>
                                        <Box sx={{ display: 'flex', gap: 1.5, mb: 6 }}>
                                            {movie.genres?.map(genre => (
                                                <Chip
                                                    key={genre}
                                                    label={genre}
                                                    sx={{
                                                        bgcolor: 'rgba(255,255,255,0.05)',
                                                        color: 'white',
                                                        fontWeight: 600,
                                                        border: '1px solid rgba(255,255,255,0.1)',
                                                        '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
                                                    }}
                                                />
                                            ))}
                                        </Box>

                                        <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>Cast Members</Typography>
                                        <Box sx={{
                                            display: 'flex',
                                            gap: 3,
                                            overflowX: 'auto',
                                            pb: 2,
                                            '&::-webkit-scrollbar': { height: '6px' },
                                            '&::-webkit-scrollbar-thumb': { bgcolor: 'rgba(255,255,255,0.1)', borderRadius: '10px' }
                                        }}>
                                            {cast.map(actor => (
                                                <Box key={actor.id} sx={{ minWidth: 120, textAlign: 'center' }}>
                                                    <Avatar
                                                        src={actor.image}
                                                        sx={{
                                                            width: 120,
                                                            height: 120,
                                                            mb: 1.5,
                                                            border: '3px solid transparent',
                                                            transition: 'all 0.3s ease',
                                                            '&:hover': { borderColor: '#FF2D2D', transform: 'scale(1.05)' }
                                                        }}
                                                    />
                                                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>{actor.name}</Typography>
                                                    <Typography sx={{ color: '#A1A1AA', fontSize: '0.8rem' }}>{actor.character}</Typography>
                                                </Box>
                                            ))}
                                        </Box>
                                    </Box>
                                </Fade>
                            )}

                            {activeTab === 1 && (
                                <Fade in={true} timeout={500}>
                                    <Box>
                                        <Typography variant="body1" sx={{ color: '#A1A1AA', lineHeight: 2 }}>
                                            Full production details and technical specs will be listed here.
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris.
                                            Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor.
                                        </Typography>
                                    </Box>
                                </Fade>
                            )}
                        </Box>

                        <Divider sx={{ borderColor: 'rgba(255,255,255,0.05)', mb: 6 }} />

                        <Box>
                            <MovieRow title="More Like This" movies={similarMovies} />
                        </Box>
                    </Grid>
                </Grid>
            </Container>

            {/* Trailer Modal */}
            <Dialog
                open={showTrailer}
                onClose={() => setShowTrailer(false)}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: { bgcolor: 'black', borderRadius: '16px', overflow: 'hidden' }
                }}
            >
                <DialogContent sx={{ p: 0, position: 'relative', aspectRatio: '16/9' }}>
                    <IconButton
                        onClick={() => setShowTrailer(false)}
                        sx={{ position: 'absolute', top: 16, right: 16, zIndex: 10, bgcolor: 'rgba(0,0,0,0.5)', color: 'white' }}
                    >
                        <X />
                    </IconButton>
                    {movie.trailerUrl ? (
                        <iframe
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/${movie.trailerUrl}?autoplay=1`}
                            title="Movie Trailer"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Typography>No trailer available</Typography>
                        </Box>
                    )}
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default MovieDetailsPage;
