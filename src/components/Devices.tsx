import React from 'react';
import { Box, Typography, Container, Grid, Paper } from '@mui/material';
import { Monitor, Smartphone, Laptop, Tablet, Gamepad } from 'lucide-react';

const DEVICE_DATA = [
    { icon: <Monitor size={48} />, name: 'Smart TVs' },
    { icon: <Smartphone size={48} />, name: 'Smartphones' },
    { icon: <Tablet size={48} />, name: 'Tablets' },
    { icon: <Laptop size={48} />, name: 'Laptops' },
    { icon: <Gamepad size={48} />, name: 'Game Consoles' },
];

const Devices: React.FC = () => {
    return (
        <Box sx={{ py: 10, backgroundColor: '#0A0A0A' }}>
            <Container maxWidth="xl" sx={{ textAlign: 'center' }}>
                <Typography variant="h2" sx={{ fontWeight: 800, mb: 2 }}>
                    Watch on all your favorite devices
                </Typography>
                <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 8 }}>
                    Whether it's your big screen or your phone, we've got you covered.
                </Typography>

                <Grid container justifyContent="center" spacing={4}>
                    {DEVICE_DATA.map((device, index) => (
                        <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={index}>
                            <Paper
                                sx={{
                                    p: 4,
                                    backgroundColor: 'transparent',
                                    border: '1px solid #27272A',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        backgroundColor: '#141414',
                                        borderColor: '#FF2D2D',
                                        transform: 'translateY(-5px)',
                                        boxShadow: '0 0 20px rgba(255, 45, 45, 0.2)'
                                    }
                                }}
                            >
                                <Box sx={{ color: '#FFFFFF', mb: 2, display: 'flex', justifyContent: 'center' }}>
                                    {device.icon}
                                </Box>
                                <Typography variant="body1" sx={{ fontWeight: 600, color: '#FFFFFF' }}>
                                    {device.name}
                                </Typography>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Devices;
