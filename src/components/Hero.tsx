import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography, Button, Container, TextField } from '@mui/material';
import gsap from 'gsap';
import { useNavigate } from 'react-router';
import type { Movie } from '../types';

interface HeroProps {
    movie?: Movie;
}

const Hero: React.FC<HeroProps> = ({ movie }) => {
    const navigate = useNavigate();
    const [emailInput, setEmailInput] = useState('');
    const heroRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLHeadingElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);

    const backdropUrl = (movie as any)?.backdrop || movie?.image || "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=2070";
    const displayTitle = movie?.title || "Unlimited Movies. Series. Originals.";
    const displayDesc = movie?.description || "Watch anywhere. Cancel anytime. Start your 3-month free trial.";

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(titleRef.current, { y: 50, opacity: 0, duration: 1, ease: 'power4.out', delay: 0.5 });
            gsap.from(subtitleRef.current, { y: 30, opacity: 0, duration: 1, ease: 'power4.out', delay: 0.8 });
            gsap.from(ctaRef.current, { y: 20, opacity: 0, duration: 1, ease: 'power4.out', delay: 1.1 });
        }, heroRef);
        return () => ctx.revert();
    }, [movie]); // Re-animate if movie changes

    const handleStartTrial = () => {
        navigate(`/start-trial?email=${encodeURIComponent(emailInput)}`);
    };

    return (
        <Box
            ref={heroRef}
            sx={{
                position: 'relative',
                height: '100vh',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                backgroundImage: `url("${backdropUrl}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(to top, #0A0A0A 0%, rgba(10, 10, 10, 0.2) 60%, rgba(10, 10, 10, 0.8) 100%)',
                    zIndex: 1
                }
            }}
        >
            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                <Typography
                    ref={titleRef}
                    variant="h1"
                    sx={{
                        fontWeight: 800,
                        mb: 2,
                        fontSize: { xs: '2.5rem', md: '5rem' },
                        letterSpacing: '-2px',
                        color: '#FFFFFF',
                        textShadow: '0 4px 12px rgba(0,0,0,0.5)'
                    }}
                >
                    {displayTitle}
                </Typography>

                <Typography
                    ref={subtitleRef}
                    variant="h2"
                    sx={{
                        fontSize: { xs: '18px', md: '24px' },
                        fontWeight: 400,
                        color: '#E4E4E7',
                        mb: 6,
                        maxWidth: '800px',
                        mx: 'auto'
                    }}
                >
                    {displayDesc}
                </Typography>

                <Box
                    ref={ctaRef}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 2,
                        maxWidth: '600px',
                        mx: 'auto'
                    }}
                >
                    <Box sx={{ display: 'flex', gap: 1, width: '100%', mb: 1 }}>
                        <TextField
                            placeholder="Enter email to start trial"
                            variant="outlined"
                            fullWidth
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            sx={{
                                background: 'rgba(255, 255, 255, 0.15)',
                                backdropFilter: 'blur(12px)',
                                borderRadius: '4px',
                                '& .MuiOutlinedInput-root': {
                                    color: '#FFFFFF',
                                    '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
                                }
                            }}
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={handleStartTrial}
                            sx={{ whiteSpace: 'nowrap', px: 4 }}
                        >
                            Get Started
                        </Button>
                    </Box>
                    <Typography variant="body1" sx={{ color: '#A1A1AA' }}>
                        3 months free. Cancel anytime.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Hero;
