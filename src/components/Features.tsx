import React from 'react';
import { Box, Typography, Container, Grid, Card } from '@mui/material';
import { Tv, Download, Sparkles, Film, Wifi, Shield } from 'lucide-react';

const FEATURE_DATA = [
    {
        icon: <Tv size={32} color="#FF2D2D" />,
        title: 'Watch Anywhere',
        desc: 'Stream on your phone, tablet, laptop, and TV without paying more.'
    },
    {
        icon: <Download size={32} color="#3B82F6" />,
        title: 'Download Offline',
        desc: 'Watch your favorites anytime, anywhere — even without an internet connection.'
    },
    {
        icon: <Sparkles size={32} color="#8B5CF6" />,
        title: '4K Ultra HD',
        desc: 'Stunning resolution with HDR support for an unmatched cinematic experience.'
    },
    {
        icon: <Shield size={32} color="#F59E0B" />,
        title: 'No Ads',
        desc: 'Focus on what matters. No interruptions, no ads, just pure cinematic bliss.'
    },
    {
        icon: <Wifi size={32} color="#FF2D2D" />,
        title: 'Smart Streaming',
        desc: 'Advanced compression that saves data while maintaining crystal clear quality.'
    },
    {
        icon: <Film size={32} color="#3B82F6" />,
        title: 'New Weeky Releases',
        desc: 'Fresh content added every single week. There is always something new to discover.'
    }
];

const Features: React.FC = () => {
    return (
        <Box sx={{ py: 10, backgroundColor: '#0A0A0A' }}>
            <Container maxWidth="xl">
                <Typography
                    variant="h2"
                    sx={{
                        fontSize: '36px',
                        fontWeight: 800,
                        textAlign: 'center',
                        mb: 2,
                        background: 'linear-gradient(90deg, #FFFFFF 0%, #A1A1AA 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}
                >
                    Why choose ODI?
                </Typography>
                <Typography
                    variant="body1"
                    sx={{ textAlign: 'center', mb: 8, color: '#A1A1AA', fontSize: '18px' }}
                >
                    Experience premium streaming like never before.
                </Typography>

                <Grid container spacing={4}>
                    {FEATURE_DATA.map((feature, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                            <Card
                                sx={{
                                    p: 4,
                                    height: '100%',
                                    backgroundColor: '#141414',
                                    border: '1px solid #27272A',
                                    transition: 'border-color 0.3s ease',
                                    '&:hover': {
                                        borderColor: '#FF2D2D',
                                        transform: 'none',
                                        boxShadow: 'none'
                                    }
                                }}
                            >
                                <Box sx={{ mb: 3 }}>
                                    {feature.icon}
                                </Box>
                                <Typography variant="h6" sx={{ color: '#FFFFFF', mb: 1 }}>
                                    {feature.title}
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#A1A1AA', lineHeight: 1.6 }}>
                                    {feature.desc}
                                </Typography>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Features;
