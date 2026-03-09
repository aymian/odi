import React from 'react';
import { Box, Typography, Container, Grid, Button, Card, CardHeader, CardContent, Divider, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Check } from 'lucide-react';

const PLANS = [
    {
        title: 'Starter',
        price: '$0',
        period: 'for 3 months',
        features: ['Access to 500+ Movies', 'Standard HD (720p)', 'One device at a time', 'Cancel anytime'],
        cta: 'Start 3-month free trial',
        highlight: false
    },
    {
        title: 'Standard',
        price: '$9.99',
        period: '/ month',
        features: ['Access to all Movies & TV', 'Full HD (1080p)', 'Two devices at a time', 'Watch offline', 'Cancel anytime'],
        cta: 'Get Started',
        highlight: true
    },
    {
        title: 'Premium',
        price: '$15.99',
        period: '/ month',
        features: ['Everything in Standard', '4K Ultra HD + HDR', 'Four devices at a time', 'Best for families', 'Exclusive early access'],
        cta: 'Get Premium',
        highlight: false
    }
];

const Pricing: React.FC = () => {
    return (
        <Box sx={{ py: 10, backgroundColor: '#0A0A0A' }}>
            <Container maxWidth="xl">
                <Typography variant="h2" sx={{ fontWeight: 800, textAlign: 'center', mb: 1 }}>
                    The right plan for your binge-watching
                </Typography>
                <Typography variant="body1" sx={{ textAlign: 'center', color: '#A1A1AA', mb: 8 }}>
                    Simple price. Cancel anytime. Start with our 3-month free trial.
                </Typography>

                <Grid container spacing={4} alignItems="stretch">
                    {PLANS.map((plan, index) => (
                        <Grid size={{ xs: 12, md: 4 }} key={index}>
                            <Card
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    backgroundColor: '#141414',
                                    border: plan.highlight ? '2px solid #FF2D2D' : '1px solid #27272A',
                                    position: 'relative'
                                }}
                            >
                                {plan.highlight && (
                                    <Box
                                        sx={{
                                            position: 'absolute',
                                            top: 0,
                                            left: '50%',
                                            transform: 'translateX(-50%) translateY(-50%)',
                                            backgroundColor: '#FF2D2D',
                                            px: 2,
                                            py: 0.5,
                                            borderRadius: '4px'
                                        }}
                                    >
                                        <Typography sx={{ color: '#FFFFFF', fontWeight: 700, fontSize: '12px' }}>MOST POPULAR</Typography>
                                    </Box>
                                )}
                                <CardHeader
                                    title={plan.title}
                                    titleTypographyProps={{ variant: 'h6', fontWeight: 800, color: '#FFFFFF', textAlign: 'center', pt: 4 }}
                                />
                                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                                    <Typography variant="h2" sx={{ fontWeight: 800, color: '#FFFFFF' }}>{plan.price}</Typography>
                                    <Typography variant="body2" sx={{ color: '#A1A1AA', mb: 4 }}>{plan.period}</Typography>
                                    <Divider sx={{ mb: 4, borderColor: 'rgba(255, 255, 255, 0.1)' }} />
                                    <List dense>
                                        {plan.features.map((feature, i) => (
                                            <ListItem key={i} sx={{ px: 0 }}>
                                                <ListItemIcon sx={{ minWidth: 24 }}>
                                                    <Check size={16} color="#FF2D2D" />
                                                </ListItemIcon>
                                                <ListItemText primary={feature} primaryTypographyProps={{ variant: 'body2', color: '#FFFFFF' }} />
                                            </ListItem>
                                        ))}
                                    </List>
                                </CardContent>
                                <Box sx={{ p: 4, mt: 'auto' }}>
                                    <Button
                                        fullWidth
                                        variant={plan.highlight ? 'contained' : 'outlined'}
                                        color="primary"
                                        sx={{
                                            borderColor: plan.highlight ? 'none' : 'rgba(255, 255, 255, 0.5)',
                                            color: plan.highlight ? '#FFFFFF' : '#FFFFFF',
                                            '&:hover': {
                                                backgroundColor: plan.highlight ? '#FF2D2D' : 'rgba(255, 255, 255, 0.1)',
                                                borderColor: '#FFFFFF'
                                            }
                                        }}
                                    >
                                        {plan.cta}
                                    </Button>
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Pricing;
