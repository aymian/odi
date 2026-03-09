import React from 'react';
import { Box, Typography, Container, Grid } from '@mui/material';
import { UserPlus, Star, AppWindow } from 'lucide-react';

const STEPS_DATA = [
    { icon: <UserPlus size={40} color="#FF2D2D" />, title: 'Create your account', desc: 'Join the world of ODI and start your free journey.' },
    { icon: <Star size={40} color="#3B82F6" />, title: 'Choose your plan', desc: 'Select the plan that fits your cinematic needs.' },
    { icon: <AppWindow size={40} color="#8B5CF6" />, title: 'Start watching instantly', desc: 'Dive into our vast library of movies and series.' },
];

const HowItWorks: React.FC = () => {
    return (
        <Box sx={{ py: 10, backgroundColor: '#0A0A0A' }}>
            <Container maxWidth="xl" sx={{ textAlign: 'center' }}>
                <Typography
                    variant="h2"
                    sx={{
                        fontWeight: 800,
                        mb: 2,
                        background: 'linear-gradient(90deg, #FFFFFF 0%, #A1A1AA 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}
                >
                    How it works
                </Typography>
                <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 8 }}>
                    Simple, fast, and easy. Get started in minutes.
                </Typography>

                <Grid container spacing={4} sx={{ position: 'relative' }}>
                    {STEPS_DATA.map((step, index) => (
                        <Grid size={{ xs: 12, md: 4 }} key={index} sx={{ textAlign: 'center' }}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    mb: 4,
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    '&::after': index < STEPS_DATA.length - 1 ? {
                                        content: '""',
                                        position: 'absolute',
                                        right: '-20%',
                                        top: '50%',
                                        width: '40%',
                                        height: '2px',
                                        background: 'rgba(255, 255, 255, 0.1)',
                                        display: { xs: 'none', md: 'block' }
                                    } : {}
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 80,
                                        height: 80,
                                        borderRadius: '50%',
                                        backgroundColor: '#141414',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: '1px solid #27272A',
                                        zIndex: 2,
                                        '&:hover': {
                                            borderColor: '#FF2D2D',
                                            transform: 'scale(1.1)',
                                            transition: '0.3s'
                                        }
                                    }}
                                >
                                    {step.icon}
                                </Box>
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        top: -10,
                                        left: '60%',
                                        width: 24,
                                        height: 24,
                                        borderRadius: '50%',
                                        backgroundColor: '#FF2D2D',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        zIndex: 3
                                    }}
                                >
                                    <Typography sx={{ fontWeight: 800, color: '#FFFFFF', fontSize: '14px' }}>{index + 1}</Typography>
                                </Box>
                            </Box>
                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{step.title}</Typography>
                            <Typography variant="body1" sx={{ color: '#A1A1AA', fontSize: '16px' }}>{step.desc} </Typography>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default HowItWorks;
