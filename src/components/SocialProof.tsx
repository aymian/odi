import React from 'react';
import { Box, Typography, Container, Stack, Avatar, Rating } from '@mui/material';

const LOGOS = [
    'TechCrunch', 'The Verge', 'Product Hunt', 'Wired', 'Gizmodo'
];

const SocialProof: React.FC = () => {
    return (
        <Box sx={{ py: 6, backgroundColor: '#0A0A0A', borderBottom: '1px solid #27272A' }}>
            <Container maxWidth="xl">
                <Stack
                    direction={{ xs: 'column', md: 'row' }}
                    spacing={4}
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ textAlign: { xs: 'center', md: 'left' } }}
                >
                    <Box>
                        <Typography variant="h6" sx={{ color: '#FFFFFF', fontWeight: 700, mb: 1 }}>
                            Trusted by 10M+ movie lovers
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', md: 'flex-start' }, gap: 1 }}>
                            <Rating value={5} readOnly size="small" sx={{ color: '#F59E0B' }} />
                            <Typography variant="body2" sx={{ color: '#A1A1AA' }}>
                                4.9/5 Average Rating
                            </Typography>
                        </Box>
                    </Box>

                    <Stack
                        direction="row"
                        spacing={4}
                        sx={{
                            opacity: 0.5,
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                            '& > span': { fontWeight: 800, fontSize: '18px', color: '#FFFFFF', letterSpacing: '1px' }
                        }}
                    >
                        {LOGOS.map((logo) => (
                            <Typography key={logo} component="span">{logo}</Typography>
                        ))}
                    </Stack>
                </Stack>
            </Container>
        </Box>
    );
};

export default SocialProof;
