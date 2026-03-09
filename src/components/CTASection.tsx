import React from 'react';
import { Box, Typography, Container, Button } from '@mui/material';
import { Play } from 'lucide-react';

const CTASection: React.FC = () => {
    return (
        <Box
            sx={{
                py: 15,
                backgroundColor: '#0A0A0A',
                backgroundImage: 'linear-gradient(rgba(10, 10, 10, 0.8), rgba(10, 10, 10, 0.8)), url("https://images.unsplash.com/photo-1485846234645-a62644ef7467?auto=format&fit=crop&q=80&w=2069")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                textAlign: 'center',
                borderTop: '1px solid #27272A'
            }}
        >
            <Container maxWidth="md">
                <Typography variant="h2" sx={{ fontWeight: 800, mb: 4, letterSpacing: '-1px' }}>
                    Your next favorite movie is waiting.
                </Typography>
                <Typography variant="h5" sx={{ color: '#A1A1AA', mb: 8, maxWidth: '600px', mx: 'auto', fontWeight: 400 }}>
                    Join millions of movie lovers and start your journey with a 3-month free trial.
                </Typography>

                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        sx={{ px: 6, py: 2, fontSize: '18px' }}
                    >
                        Start 3-Month Free Trial Now
                    </Button>
                    <Button
                        variant="outlined"
                        size="large"
                        sx={{ px: 6, py: 2, fontSize: '18px', color: '#FFFFFF', borderColor: '#FFFFFF', '&:hover': { borderColor: '#FF2D2D', color: '#FF2D2D' } }}
                    >
                        Explore Movies
                    </Button>
                </Box>
                <Typography variant="body2" sx={{ mt: 4, color: '#A1A1AA' }}>
                    No credit card required. Cancel anytime.
                </Typography>
            </Container>
        </Box>
    );
};

export default CTASection;
