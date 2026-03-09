import React from 'react';
import { Box, Typography, Container, Grid, Button, Divider, Link } from '@mui/material';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

const FOOTER_SECTIONS = [
    {
        title: 'Platform',
        links: ['Movies', 'TV Shows', 'Originals', 'Trending Now', 'New Releases', 'Watch Offline']
    },
    {
        title: 'Company',
        links: ['About Us', 'Jobs', 'Media Center', 'Investors', 'Press Releases', 'Privacy Policy', 'Terms of Use']
    },
    {
        title: 'Support',
        links: ['Help Center', 'Account', 'Contact Us', 'Gift Cards', 'Speed Test', 'Legal Notices']
    },
];

const Footer: React.FC = () => {
    return (
        <Box sx={{ py: 10, backgroundColor: '#0A0A0A', borderTop: '1px solid #27272A' }}>
            <Container maxWidth="xl">
                <Grid container spacing={8}>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#FF2D2D', mb: 3 }}>ODI</Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 4, maxWidth: '300px' }}>
                            Your ultimate destination for cinematic excellence. Experience movies and series like never before.
                            Start your journey today.
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            {[<Facebook />, <Twitter />, <Instagram />, <Youtube />].map((icon, i) => (
                                <Box key={i} sx={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: '#141414', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', '&:hover': { color: '#FF2D2D', backgroundColor: '#1F1F1F' } }}>
                                    {icon}
                                </Box>
                            ))}
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 8 }}>
                        <Grid container spacing={4}>
                            {FOOTER_SECTIONS.map((section, index) => (
                                <Grid size={{ xs: 6, sm: 4 }} key={index}>
                                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#FFFFFF', mb: 3 }}>{section.title}</Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        {section.links.map((link, i) => (
                                            <Link
                                                key={i}
                                                href="#"
                                                underline="none"
                                                sx={{
                                                    color: '#A1A1AA',
                                                    '&:hover': { color: '#FF2D2D' },
                                                    transition: 'color 0.2s'
                                                }}
                                            >
                                                {link}
                                            </Link>
                                        ))}
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>
                </Grid>

                <Divider sx={{ my: 6, borderColor: 'rgba(255, 255, 255, 0.1)' }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                    <Typography variant="body2" sx={{ color: '#A1A1AA' }}>
                        © {new Date().getFullYear()} ODI Streaming. All rights reserved.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 4 }}>
                        <Typography variant="body2" sx={{ color: '#A1A1AA', cursor: 'pointer', '&:hover': { color: '#FFFFFF' } }}>Cookies</Typography>
                        <Typography variant="body2" sx={{ color: '#A1A1AA', cursor: 'pointer', '&:hover': { color: '#FFFFFF' } }}>Privacy</Typography>
                        <Typography variant="body2" sx={{ color: '#A1A1AA', cursor: 'pointer', '&:hover': { color: '#FFFFFF' } }}>Terms</Typography>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;
