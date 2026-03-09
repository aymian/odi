import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Chip,
    Card,
    CardMedia,
    CardActionArea,
    TextField,
    Switch,
    FormControlLabel,
    LinearProgress,
    Stack,
    IconButton,
    Avatar,
    CircularProgress
} from '@mui/material';
import {
    Tv,
    Smartphone,
    Laptop,
    Tablet,
    Search,
    Check,
    ChevronRight,
    ChevronLeft,
    Sparkles,
    Bell,
    Heart
} from 'lucide-react';
import gsap from 'gsap';

import { db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { fetchTMDB, formatActor, formatMovie, searchTMDB } from '../lib/tmdb';
import { OnboardingSkeleton } from '../components/Skeletons';

const GENRES = [
    'Action', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Sci-Fi',
    'Romance', 'Animation', 'Documentary', 'Crime', 'Fantasy', 'Adventure'
];

const LANGUAGES = ['English', 'French', 'Spanish', 'Korean', 'Japanese', 'Hindi'];

const CONTENT_TYPES = [
    { label: 'Movies', icon: '🎬' },
    { label: 'TV Series', icon: '📺' },
    { label: 'Documentaries', icon: '🎥' },
    { label: 'Anime', icon: '🎌' },
    { label: 'Short films', icon: '🎞️' }
];

const MOODS = [
    'Relaxing movies', 'Mind-blowing stories', 'Action packed films',
    'Funny shows', 'Deep dramas'
];

const DEVICES = [
    { label: 'TV', icon: <Tv size={24} /> },
    { label: 'Laptop', icon: <Laptop size={24} /> },
    { label: 'Phone', icon: <Smartphone size={24} /> },
    { label: 'Tablet', icon: <Tablet size={24} /> }
];

const OnboardingPage: React.FC = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const step = parseInt(searchParams.get('step') || '1');
    const email = searchParams.get('email') || '';
    const containerRef = useRef<HTMLDivElement>(null);
    const [loadingMovies, setLoadingMovies] = useState(true);
    const [availableMovies, setAvailableMovies] = useState<any[]>([]);

    // State for all answers
    const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
    const [selectedMovies, setSelectedMovies] = useState<string[]>([]);
    const [favoriteActors, setFavoriteActors] = useState<string[]>([]);
    const [actorSearch, setActorSearch] = useState('');
    const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
    const [selectedContentType, setSelectedContentType] = useState<string | null>(null);
    const [selectedMood, setSelectedMood] = useState<string | null>(null);
    const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
    const [notifications, setNotifications] = useState({
        releases: true,
        recommendations: true,
        originals: true
    });
    const [dbLoading, setDbLoading] = useState(false);

    const [actorSearchResults, setActorSearchResults] = useState<any[]>([]);
    const [searchingActors, setSearchingActors] = useState(false);

    useEffect(() => {
        const searchActors = async () => {
            if (actorSearch.length < 2) {
                setActorSearchResults([]);
                return;
            }
            setSearchingActors(true);
            try {
                const data = await searchTMDB('person', actorSearch);
                setActorSearchResults(data.results.slice(0, 5).map(formatActor));
            } catch (e) {
                console.error("Actor search error", e);
            } finally {
                setSearchingActors(false);
            }
        };
        const timer = setTimeout(searchActors, 500);
        return () => clearTimeout(timer);
    }, [actorSearch]);

    useEffect(() => {
        // Fetch movies for step 3
        const fetchMovies = async () => {
            try {
                const data = await fetchTMDB('/movie/popular');
                const moviesList = data.results || [];
                setAvailableMovies(moviesList.slice(0, 30).map(formatMovie));
            } catch (e) {
                console.error("TMDB Onboarding Error:", e);
                setAvailableMovies([
                    { title: 'Inception', image: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7?w=300' },
                    { title: 'Interstellar', image: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=300' },
                    { title: 'The Dark Knight', image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=300' },
                    { title: 'Pulp Fiction', image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=300' },
                    { title: 'The Matrix', image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=300' },
                    { title: 'Spirited Away', image: 'https://images.unsplash.com/photo-1607604276483-4efdd6d44bb6?w=300' }
                ]);
            } finally {
                setLoadingMovies(false);
            }
        };
        fetchMovies();
    }, []);

    const updateStepParams = (newStep: number) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('step', newStep.toString());
        setSearchParams(newParams);
    };

    const handleNext = async () => {
        setDbLoading(true);
        try {
            if (email) {
                const userDoc = doc(db, "users", email);
                let updateData: any = {};

                // Map steps to data fields
                if (step === 2) updateData.genres = selectedGenres;
                if (step === 3) updateData.movies = selectedMovies;
                if (step === 4) updateData.actors = favoriteActors;
                if (step === 5) updateData.languages = selectedLanguages;
                if (step === 6) updateData.contentType = selectedContentType;
                if (step === 7) updateData.mood = selectedMood;
                if (step === 8) updateData.device = selectedDevice;
                if (step === 9) updateData.notifications = notifications;
                if (step === 10) updateData.onboardingCompleted = true;

                if (Object.keys(updateData).length > 0) {
                    await updateDoc(userDoc, updateData);
                }
            }

            if (step === 10) {
                navigate('/');
                return;
            }

            gsap.to('.onboarding-content', {
                opacity: 0,
                y: -20,
                duration: 0.3,
                onComplete: () => {
                    updateStepParams(step + 1);
                    gsap.fromTo('.onboarding-content',
                        { opacity: 0, y: 20 },
                        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'all' }
                    );
                }
            });
        } catch (error) {
            console.error("Error updating onboarding:", error);
        } finally {
            setDbLoading(false);
        }
    };

    const handleBack = () => {
        if (step === 1) return;

        gsap.to('.onboarding-content', {
            opacity: 0,
            y: 20,
            duration: 0.3,
            onComplete: () => {
                updateStepParams(step - 1);
                gsap.fromTo('.onboarding-content',
                    { opacity: 0, y: -20 },
                    { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'all' }
                );
            }
        });
    };

    const handleSkip = () => {
        if (step === 2) return; // Genres mandatory
        handleNext();
    };

    const toggleGenre = (genre: string) => {
        setSelectedGenres(prev =>
            prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
        );
    };

    const toggleMovie = (title: string) => {
        setSelectedMovies(prev =>
            prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]
        );
    };

    const addActor = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && actorSearch.trim()) {
            setFavoriteActors(prev => [...prev, actorSearch.trim()]);
            setActorSearch('');
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <Box className="onboarding-content" textAlign="center">
                        <Typography variant="h2" sx={{ fontWeight: 800, mb: 2 }}>Welcome to ODI.</Typography>
                        <Typography variant="h5" sx={{ color: '#A1A1AA', mb: 6, fontWeight: 400 }}>
                            Let’s personalize your experience.<br />This takes less than 30 seconds.
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            onClick={handleNext}
                            sx={{ px: 8, py: 2, fontSize: '1.2rem', borderRadius: '30px' }}
                        >
                            Start
                        </Button>
                        <Typography variant="body2" sx={{ mt: 4, color: '#27272A' }}>
                            Your answers help us recommend better movies.
                        </Typography>
                    </Box>
                );

            case 2:
                return (
                    <Box className="onboarding-content">
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Choose Favorite Genres</Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 4 }}>Select at least 3 for best results.</Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 6 }}>
                            {GENRES.map(genre => (
                                <Chip
                                    key={genre}
                                    label={genre}
                                    clickable
                                    onClick={() => toggleGenre(genre)}
                                    sx={{
                                        py: 3, px: 2, fontSize: '1rem',
                                        backgroundColor: selectedGenres.includes(genre) ? '#FF2D2D' : 'rgba(255, 255, 255, 0.05)',
                                        color: '#FFFFFF',
                                        border: '1px solid',
                                        borderColor: selectedGenres.includes(genre) ? '#FF2D2D' : 'rgba(255, 255, 255, 0.1)',
                                        '&:hover': { backgroundColor: selectedGenres.includes(genre) ? '#E60000' : 'rgba(255, 255, 255, 0.1)' }
                                    }}
                                />
                            ))}
                        </Box>
                        <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={selectedGenres.length < 3}
                            onClick={handleNext}
                            sx={{ py: 2 }}
                        >
                            Continue ({selectedGenres.length}/3)
                        </Button>
                    </Box>
                );

            case 3:
                return (
                    <Box className="onboarding-content">
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Select Movies You Like</Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 4 }}>Minimum: 5 movies.</Typography>
                        <Grid container spacing={2} sx={{ mb: 6 }}>
                            {availableMovies.map((movie, i) => (
                                <Grid size={{ xs: 4 }} key={i}>
                                    <Box
                                        onClick={() => toggleMovie(movie.title)}
                                        sx={{
                                            position: 'relative',
                                            cursor: 'pointer',
                                            borderRadius: '8px',
                                            overflow: 'hidden',
                                            aspectRatio: '2/3',
                                            border: '3px solid',
                                            borderColor: selectedMovies.includes(movie.title) ? '#FF2D2D' : 'transparent',
                                            transition: 'all 0.2s ease',
                                            backgroundColor: '#141414',
                                            '&:hover .movie-details': {
                                                opacity: 1,
                                                transform: 'translateY(0)'
                                            }
                                        }}
                                    >
                                        <img
                                            src={movie.image || movie.posterUrl || 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=200'}
                                            alt={movie.title}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />

                                        {/* Detailed Hover Overlay */}
                                        <Box
                                            className="movie-details"
                                            sx={{
                                                position: 'absolute',
                                                bottom: 0,
                                                left: 0,
                                                right: 0,
                                                background: 'linear-gradient(to top, rgba(0,0,0,0.95), transparent)',
                                                p: 1.5,
                                                opacity: 0,
                                                transform: 'translateY(10px)',
                                                transition: 'all 0.3s ease',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'flex-end',
                                                height: '100%'
                                            }}
                                        >
                                            <Typography sx={{ color: 'white', fontSize: '12px', fontWeight: 800, mb: 0.5 }}>
                                                {movie.title}
                                            </Typography>
                                            <Typography sx={{ color: '#A1A1AA', fontSize: '10px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                                {movie.description}
                                            </Typography>
                                        </Box>

                                        {selectedMovies.includes(movie.title) && (
                                            <Box sx={{ position: 'absolute', top: 8, right: 8, backgroundColor: '#FF2D2D', borderRadius: '50%', p: 0.5, zIndex: 5 }}>
                                                <Check size={16} color="white" />
                                            </Box>
                                        )}
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                        <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={selectedMovies.length < 5}
                            onClick={handleNext}
                            sx={{ py: 2 }}
                        >
                            {selectedMovies.length < 5 ? `Selected ${selectedMovies.length}/5` : 'Continue'}
                        </Button>
                    </Box>
                );

            case 4:
                return (
                    <Box className="onboarding-content">
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Favorite Actors</Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 4 }}>Who makes you want to watch?</Typography>
                        <Box sx={{ position: 'relative' }}>
                            <TextField
                                fullWidth
                                placeholder="Search actors..."
                                value={actorSearch}
                                onChange={(e) => setActorSearch(e.target.value)}
                                InputProps={{
                                    startAdornment: <Search size={20} color="#A1A1AA" style={{ marginRight: 12 }} />,
                                    endAdornment: searchingActors && <CircularProgress size={20} color="inherit" />
                                }}
                                sx={{ mb: 1, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                            />
                            {actorSearchResults.length > 0 && (
                                <Box sx={{
                                    position: 'absolute',
                                    top: '56px',
                                    left: 0,
                                    right: 0,
                                    backgroundColor: '#141414',
                                    border: '1px solid #27272A',
                                    borderRadius: '8px',
                                    zIndex: 10,
                                    overflow: 'hidden'
                                }}>
                                    {actorSearchResults.map(actor => (
                                        <Box
                                            key={actor.id}
                                            onClick={() => {
                                                if (!favoriteActors.includes(actor.name)) {
                                                    setFavoriteActors(prev => [...prev, actor.name]);
                                                }
                                                setActorSearch('');
                                                setActorSearchResults([]);
                                            }}
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 2,
                                                p: 1.5,
                                                cursor: 'pointer',
                                                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' }
                                            }}
                                        >
                                            <Avatar src={actor.image} sx={{ width: 40, height: 40 }} />
                                            <Typography sx={{ color: 'white' }}>{actor.name}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            )}
                        </Box>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 6, minHeight: '60px', mt: 2 }}>
                            {favoriteActors.map(actor => (
                                <Chip
                                    key={actor}
                                    label={actor}
                                    onDelete={() => setFavoriteActors(prev => prev.filter(a => a !== actor))}
                                    sx={{ backgroundColor: '#FF2D2D', color: 'white' }}
                                />
                            ))}
                        </Box>
                        <Button fullWidth variant="contained" size="large" onClick={handleNext} sx={{ py: 2 }}>
                            {favoriteActors.length > 0 ? 'Continue' : 'Skip'}
                        </Button>
                    </Box>
                );

            case 5:
                return (
                    <Box className="onboarding-content">
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Language Preferences</Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 4 }}>What languages do you prefer to watch in?</Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 6 }}>
                            {LANGUAGES.map(lang => (
                                <Chip
                                    key={lang}
                                    label={lang}
                                    onClick={() => setSelectedLanguages(prev =>
                                        prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
                                    )}
                                    sx={{
                                        py: 3, px: 2, fontSize: '1rem',
                                        backgroundColor: selectedLanguages.includes(lang) ? '#FF2D2D' : 'rgba(255, 255, 255, 0.05)',
                                        color: '#FFFFFF'
                                    }}
                                />
                            ))}
                        </Box>
                        <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={selectedLanguages.length === 0}
                            onClick={handleNext}
                            sx={{ py: 2 }}
                        >
                            Continue
                        </Button>
                    </Box>
                );

            case 6:
                return (
                    <Box className="onboarding-content">
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Content Types</Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 4 }}>What do you feel like watching most?</Typography>
                        <Grid container spacing={2} sx={{ mb: 6 }}>
                            {CONTENT_TYPES.map(type => (
                                <Grid size={{ xs: 6 }} key={type.label}>
                                    <Card
                                        onClick={() => setSelectedContentType(type.label)}
                                        sx={{
                                            backgroundColor: selectedContentType === type.label ? '#FF2D2D' : '#141414',
                                            border: '1px solid rgba(255, 255, 255, 0.1)',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease',
                                            '&:hover': { transform: 'translateY(-4px)' }
                                        }}
                                    >
                                        <Box sx={{ p: 3, textAlign: 'center' }}>
                                            <Typography variant="h3" sx={{ mb: 1 }}>{type.icon}</Typography>
                                            <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>{type.label}</Typography>
                                        </Box>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                        <Button fullWidth variant="contained" size="large" onClick={handleNext} sx={{ py: 2 }}>
                            Continue
                        </Button>
                    </Box>
                );

            case 7:
                return (
                    <Box className="onboarding-content">
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Viewing Mood</Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 4 }}>What do you usually watch?</Typography>
                        <Stack spacing={2} sx={{ mb: 6 }}>
                            {MOODS.map(mood => (
                                <Box
                                    key={mood}
                                    onClick={() => setSelectedMood(mood)}
                                    sx={{
                                        p: 2.5,
                                        borderRadius: '12px',
                                        backgroundColor: selectedMood === mood ? 'rgba(255, 45, 45, 0.1)' : '#141414',
                                        border: '2px solid',
                                        borderColor: selectedMood === mood ? '#FF2D2D' : 'rgba(255, 255, 255, 0.05)',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>{mood}</Typography>
                                    {selectedMood === mood && <Check size={20} color="#FF2D2D" />}
                                </Box>
                            ))}
                        </Stack>
                        <Button fullWidth variant="contained" size="large" onClick={handleNext} sx={{ py: 2 }}>
                            Continue
                        </Button>
                    </Box>
                );

            case 8:
                return (
                    <Box className="onboarding-content">
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Device Preference</Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 4 }}>Where do you watch most?</Typography>
                        <Grid container spacing={2} sx={{ mb: 6 }}>
                            {DEVICES.map(device => (
                                <Grid size={{ xs: 6 }} key={device.label}>
                                    <Box
                                        onClick={() => setSelectedDevice(device.label)}
                                        sx={{
                                            p: 4,
                                            textAlign: 'center',
                                            borderRadius: '16px',
                                            backgroundColor: selectedDevice === device.label ? 'rgba(255, 45, 45, 0.1)' : '#141414',
                                            border: '2px solid',
                                            borderColor: selectedDevice === device.label ? '#FF2D2D' : 'rgba(255, 255, 255, 0.05)',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease'
                                        }}
                                    >
                                        <Box sx={{ color: selectedDevice === device.label ? '#FF2D2D' : '#A1A1AA', mb: 1 }}>
                                            {device.icon}
                                        </Box>
                                        <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>{device.label}</Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                        <Button fullWidth variant="contained" size="large" onClick={handleNext} sx={{ py: 2 }}>
                            Continue
                        </Button>
                    </Box>
                );

            case 9:
                return (
                    <Box className="onboarding-content">
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Notifications</Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 4 }}>Stay updated with what matters.</Typography>
                        <Stack spacing={3} sx={{ mb: 6 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderRadius: '12px', backgroundColor: '#141414' }}>
                                <Box>
                                    <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>New Releases</Typography>
                                    <Typography variant="body2" sx={{ color: '#A1A1AA' }}>Alerts for movies you've been waiting for</Typography>
                                </Box>
                                <Switch
                                    checked={notifications.releases}
                                    onChange={(e) => setNotifications(prev => ({ ...prev, releases: e.target.checked }))}
                                />
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderRadius: '12px', backgroundColor: '#141414' }}>
                                <Box>
                                    <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>Recommendations</Typography>
                                    <Typography variant="body2" sx={{ color: '#A1A1AA' }}>Tailored suggestions based on your taste</Typography>
                                </Box>
                                <Switch
                                    checked={notifications.recommendations}
                                    onChange={(e) => setNotifications(prev => ({ ...prev, recommendations: e.target.checked }))}
                                />
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderRadius: '12px', backgroundColor: '#141414' }}>
                                <Box>
                                    <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>ODI Originals</Typography>
                                    <Typography variant="body2" sx={{ color: '#A1A1AA' }}>Exclusive behind-the-scenes and premières</Typography>
                                </Box>
                                <Switch
                                    checked={notifications.originals}
                                    onChange={(e) => setNotifications(prev => ({ ...prev, originals: e.target.checked }))}
                                />
                            </Box>
                        </Stack>
                        <Button fullWidth variant="contained" size="large" onClick={handleNext} sx={{ py: 2 }}>
                            Continue
                        </Button>
                    </Box>
                );

            case 10:
                return (
                    <Box className="onboarding-content" textAlign="center">
                        <Box sx={{ mb: 4, display: 'inline-flex', p: 3, borderRadius: '50%', backgroundColor: 'rgba(255, 45, 45, 0.1)' }}>
                            <Sparkles size={64} color="#FF2D2D" className="glow-animation" />
                        </Box>
                        <Typography variant="h2" sx={{ fontWeight: 800, mb: 2 }}>Your ODI experience is ready.</Typography>
                        <Typography variant="h5" sx={{ color: '#A1A1AA', mb: 6, fontWeight: 400 }}>
                            We’ve prepared personalized recommendations for you.
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            onClick={() => navigate('/')}
                            sx={{ px: 8, py: 2, fontSize: '1.2rem', borderRadius: '30px' }}
                        >
                            Start Watching
                        </Button>
                    </Box>
                );

            default:
                return null;
        }
    };

    if (loadingMovies) return <OnboardingSkeleton />;

    return (
        <Box sx={{
            backgroundColor: '#0A0A0A',
            minHeight: '100vh',
            color: 'white',
            pt: 4,
            pb: 10
        }}>
            <Container maxWidth="sm">
                <Box sx={{ mb: 6 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: '#FF2D2D' }}>ODI</Typography>
                        <Typography variant="body2" sx={{ color: '#A1A1AA' }}>Step {step} of 10</Typography>
                    </Box>
                    <LinearProgress
                        variant="determinate"
                        value={(step / 10) * 100}
                        sx={{
                            height: 6,
                            borderRadius: 3,
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            '& .MuiLinearProgress-bar': { backgroundColor: '#FF2D2D' }
                        }}
                    />
                </Box>

                <Box ref={containerRef} sx={{ position: 'relative', minHeight: '500px' }}>
                    {step > 1 && step < 10 && (
                        <IconButton
                            onClick={handleBack}
                            sx={{ position: 'absolute', left: -80, color: '#A1A1AA', display: { xs: 'none', md: 'flex' } }}
                        >
                            <ChevronLeft size={32} />
                        </IconButton>
                    )}

                    {renderStep()}

                    {step > 1 && step < 10 && (
                        <Box sx={{ mt: 4, textAlign: 'center' }}>
                            <Button onClick={handleSkip} sx={{ color: '#27272A', textTransform: 'none' }}>
                                Skip this step
                            </Button>
                        </Box>
                    )}
                </Box>
            </Container>
        </Box>
    );
};

export default OnboardingPage;
