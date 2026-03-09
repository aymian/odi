import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { Search, Bell, User } from 'lucide-react';

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AppBar
            position="fixed"
            sx={{
                background: 'transparent',
                backdropFilter: 'none',
                boxShadow: 'none',
                transition: 'all 0.3s ease-in-out',
                borderBottom: 'none'
            }}
        >
            <Container maxWidth="xl">
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 800,
                                color: '#FF2D2D',
                                letterSpacing: '1px',
                                cursor: 'pointer'
                            }}
                        >
                            ODI
                        </Typography>
                        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
                            {['Movies', 'TV Shows', 'Originals', 'New & Popular'].map((item) => (
                                <Button
                                    key={item}
                                    sx={{
                                        color: '#FFFFFF',
                                        fontSize: '14px',
                                        '&:hover': { color: '#FF2D2D' }
                                    }}
                                >
                                    {item}
                                </Button>
                            ))}
                        </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Search size={20} style={{ cursor: 'pointer', color: '#FFFFFF' }} />
                        <Bell size={20} style={{ cursor: 'pointer', color: '#FFFFFF' }} />
                        <Button
                            variant="text"
                            sx={{ color: '#FFFFFF', mr: 1, display: { xs: 'none', sm: 'block' } }}
                        >
                            Sign In
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            sx={{ borderRadius: '4px', textTransform: 'none' }}
                        >
                            Start Free Trial
                        </Button>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Header;
