import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import {
    Box,
    Container,
    Typography,
    Button,
    TextField,
    Grid,
    Card,
    CardContent,
    Stepper,
    Step,
    StepLabel,
    IconButton,
    Stack,
    CircularProgress,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper
} from '@mui/material';
import {
    Shield,
    Tv,
    Sparkles,
    ArrowLeft,
    Smartphone,
    CheckCircle2,
    Check,
    Monitor,
    Layout
} from 'lucide-react';
import gsap from 'gsap';

import { db } from '../firebase';
import { collection, addDoc, setDoc, doc, updateDoc } from 'firebase/firestore';

const COMPARISON_FEATURES = [
    { feature: 'Max Resolution', starter: '1080p (Full HD)', standard: '1080p (Full HD)', premium: '4K Ultra HD + HDR10+' },
    { feature: 'Simultaneous Streams', starter: '1 Screen', standard: '2 Screens', premium: '4 Screens' },
    { feature: 'Ad Experience', starter: 'Ad-supported', standard: 'Ad-free', premium: 'Ad-free' },
    { feature: 'Offline Downloads', starter: 'None', standard: '100 Titles', premium: 'Unlimited + Auto-Delete' },
    { feature: 'Social Watch Parties', starter: 'Join Only', standard: 'Host (Private)', premium: 'Host (Public + Verified)' },
    { feature: 'In-Party Communication', starter: 'Text Only', standard: 'Audio + Text', premium: 'Video + Audio + Gestures' },
    { feature: 'Audio Fidelity', starter: 'Standard Stereo', standard: '5.1 Surround', premium: 'Dolby Atmos / 360 Spatial' },
    { feature: 'AI Smart Skip', starter: 'Skip Intros', standard: 'Intros + Recaps', premium: 'Skip Fillers / Quiet Scenes' },
    { feature: 'X-Ray: Cast/Crew', starter: 'Basic', standard: 'Interactive Bios', premium: 'Live Social Links/Feeds' },
    { feature: 'X-Ray: Music Sync', starter: 'View Track', standard: 'Save to External Apps', premium: 'Real-time Scrolling Lyrics' },
    { feature: 'X-Ray: Shoppable UI', starter: 'View Only', standard: 'Save to Wishlist', premium: 'In-App Checkout (Buy Look)' },
    { feature: 'Content Requests', starter: 'Suggest', standard: '1 Monthly Vote', premium: '3 Priority Votes/Month' },
    { feature: 'Interactive Stories', starter: 'Basic Paths', standard: 'All Paths Unlocked', premium: 'Share Custom "Story Maps"' },
    { feature: 'Early Access', starter: 'Standard', standard: '12h Early Access', premium: '48h Early Access + Betas' },
    { feature: 'Profile Customization', starter: 'Presets', standard: 'Custom Avatars', premium: 'Animated / Video Avatars' },
    { feature: 'UI Skinning (Shadcn)', starter: 'Light/Dark', standard: '10 Color Themes', premium: 'Full Custom CSS/Styles' },
    { feature: 'Show Status Insights', starter: 'No', standard: 'Renewal Status', premium: 'Probability of Cancellation' },
    { feature: 'Bitrate Control', starter: 'Auto', standard: 'High/Low Toggles', premium: 'Max/Uncompressed Mode' },
    { feature: 'Subtitle Customization', starter: '3 Presets', standard: '15 Presets', premium: 'Upload Custom .SRT Files' },
    { feature: 'Multi-Language Audio', starter: 'Basic (2-3)', standard: 'Full (10+)', premium: 'AI Live-Dubbing (Experimental)' },
    { feature: 'Cloud Syncing', starter: 'Cross-Device', standard: 'Resume Anywhere', premium: 'Instant "Handoff" Sync' },
    { feature: 'Privacy Controls', starter: 'Standard', standard: 'Private Watching', premium: 'Pin-Locked Profiles' },
    { feature: 'Account Sharing', starter: 'Restricted', standard: '+1 Extra Member', premium: '+2 Extra "Off-Home" Members' },
    { feature: 'Director’s Content', starter: 'None', standard: 'Commentaries', premium: 'Deleted Scenes + BTS' },
    { feature: 'Community Lists', starter: 'Follow Only', standard: 'Create & Publish', premium: 'Curated "Mood Playlists"' },
    { feature: 'Live TV Channels', starter: '5 Basic', standard: '25+ Channels', premium: '100+ Live / News / Sports' },
    { feature: 'Second Screen Tools', starter: 'Remote Only', standard: 'Cast List on Mobile', premium: 'Interactive Trivia on Phone' },
    { feature: 'Parental Controls', starter: 'Basic Lock', standard: 'Time Limits', premium: 'Detailed Usage Reports' },
    { feature: 'Beta Lab Access', starter: 'No', standard: 'No', premium: 'Test New UI/UX Features' },
    { feature: 'VR/AR Integration', starter: 'No', standard: 'No', premium: 'Vella Vision (Meta/Apple)' },
    { feature: 'User Reviews', starter: 'Rate Only', standard: 'Write Reviews', premium: 'Featured Reviewer Status' },
    { feature: 'Gamified Watching', starter: 'No', standard: 'Basic Badges', premium: 'Earn Points for Digital Gear' },
    { feature: 'Search Power', starter: 'Basic Keyword', standard: 'Semantic / Genre', premium: 'Mood-Based / Vibe Search' },
    { feature: 'Content Gifting', starter: 'No', standard: 'Gift 1 Month', premium: 'Gift Individual Movies' },
    { feature: 'Offline "Traveler"', starter: 'No', standard: 'No', premium: 'Smart Pre-load (AI Predictive)' },
    { feature: 'Personalized Feed', starter: 'Basic Alg.', standard: 'Advanced Interest', premium: 'Deep AI Behavior Map' },
    { feature: 'Audio Descriptions', starter: 'Yes', standard: 'Yes', premium: 'Custom Voice Selection' },
    { feature: 'Multi-Cam Views', starter: 'No', standard: 'No', premium: 'Switch Angles (Sports/Live)' },
    { feature: 'Sleep Timer', starter: 'No', standard: '1 Preset', premium: 'Custom Intervals + Fade Out' },
    { feature: 'Cloud DVR', starter: 'No', standard: '10 Hours', premium: 'Unlimited (Live TV)' },
    { feature: 'API Access', starter: 'No', standard: 'No', premium: 'Read-Only API (For Integrations)' },
    { feature: 'Watch-Later Folders', starter: '1 List', standard: '5 Folders', premium: 'Smart Folders (Auto-Sort)' },
    { feature: 'Notification Center', starter: 'Push Only', standard: 'Granular (Email)', premium: 'Discord/Telegram Integration' },
    { feature: 'Content Discovery', starter: 'Trending', standard: '"Because You Liked"', premium: '"Hidden Gems" Discoverer' },
    { feature: 'Device Management', starter: '3 Total', standard: '10 Total', premium: 'Unlimited Registered Devices' },
    { feature: 'Ad-Skip Credits', starter: 'N/A', standard: 'No', premium: 'Earn "No-Ads" for Friends' },
    { feature: 'Interactive Polls', starter: 'View', standard: 'Vote', premium: 'Host Polls in Parties' },
    { feature: 'Creator Support', starter: 'No', standard: '"Tip" Creator', premium: 'Exclusive Creator Feed' },
    { feature: 'Data Usage Settings', starter: 'Basic', standard: '3 Levels', premium: 'Precise Mbps Cap' },
    { feature: 'Platform Loyalty', starter: 'No', standard: 'Standard Rewards', premium: 'Annual Founders Badge + Perk' }
];

const PLAN_DETAILS: Record<string, string[]> = {
    'Starter': [
        'Standard HD (720p) video quality',
        'Watch on 1 supported device at a time',
        'Access to 100+ ODI Originals & Movies',
        'Limited offline downloads available',
        'Mobile and Tablet support included',
        'Basic cinematic audio experience'
    ],
    'Standard': [
        'Full HD (1080p) crystal clear video',
        'Watch on 2 supported devices at a time',
        'Full access to all Movies & TV Shows',
        'Fast offline downloads on all devices',
        'TV, Laptop, Tablet and Mobile support',
        'Enhanced stereo audio quality'
    ],
    'Premium': [
        '4K Ultra HD + HDR cinematic quality',
        'Watch on 4 supported devices at a time',
        'Unlimited access to all content & exclusives',
        'Ultra-fast downloads for offline viewing',
        'Family sharing and multiple profiles',
        'Premium Spatial Audio & Dolby Atmos'
    ]
};

const TrialSignup: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const containerRef = useRef<HTMLDivElement>(null);

    const activeStep = parseInt(searchParams.get('step') || '0');
    const selectedPlan = searchParams.get('plan') || 'Premium';
    const emailFromUrl = searchParams.get('email') || '';

    // Step 2 Form State (local since it's sensitive)
    const [email, setEmail] = React.useState(emailFromUrl);
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const steps = ['Welcome', 'Account', 'Plan'];

    useEffect(() => {
        gsap.fromTo(containerRef.current,
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
                clearProps: 'all'
            }
        );
    }, []);

    const updateUrl = (step: number, plan?: string) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('step', step.toString());
        if (plan) newParams.set('plan', plan);
        if (email) newParams.set('email', email);
        setSearchParams(newParams);
    };

    const handleNextStep = async () => {
        setLoading(true);
        try {
            // Logic to save to Firestore based on step transition
            if (activeStep === 1) {
                // Step 1 -> 2 (Account creation)
                // We'll create the user document with email/password here.
                // In a real app we'd use Firebase Auth, but as requested:
                await setDoc(doc(db, "users", email), {
                    email,
                    password, // Warning: Password should be hashed in a production environment
                    plan: selectedPlan,
                    createdAt: new Date().toISOString(),
                    onboardingCompleted: false
                });
            } else if (activeStep === 2) {
                // Step 2 -> 3 (Plan confirmed)
                // Update existing user with plan.
                await updateDoc(doc(db, "users", email), {
                    plan: selectedPlan
                });
            }

            const nextStep = activeStep + 1;
            gsap.to('.step-content', {
                opacity: 0,
                y: -10,
                duration: 0.25,
                onComplete: () => {
                    updateUrl(nextStep);
                    gsap.fromTo('.step-content',
                        { opacity: 0, y: 10 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.4,
                            ease: 'power2.out',
                            clearProps: 'all'
                        }
                    );
                }
            });
        } catch (error) {
            console.error("Error saving to Firestore:", error);
            alert("Failed to save progress. Please check your Firebase config.");
        } finally {
            setLoading(false);
        }
    };

    const handleBackStep = () => {
        if (activeStep === 0) {
            navigate('/');
            return;
        }
        const prevStep = activeStep - 1;
        gsap.to('.step-content', {
            opacity: 0,
            y: 10,
            duration: 0.25,
            onComplete: () => {
                updateUrl(prevStep);
                gsap.fromTo('.step-content',
                    { opacity: 0, y: -10 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        ease: 'power2.out',
                        clearProps: 'all'
                    }
                );
            }
        });
    };

    const renderStepContent = () => {
        switch (activeStep) {
            case 0:
                return (
                    <Box className="step-content" sx={{ maxWidth: '520px', mx: 'auto' }}>
                        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1.5, textAlign: 'center', color: '#FFFFFF' }}>
                            Start your free trial.
                        </Typography>
                        <Typography variant="h5" sx={{ color: '#E4E4E7', mb: 6, textAlign: 'center', fontWeight: 400 }}>
                            3 months free. Cancel anytime.
                        </Typography>

                        <Stack spacing={3} sx={{ mb: 6 }}>
                            {[
                                { icon: <Tv color="#FF2D2D" />, text: 'Unlimited movies and series' },
                                { icon: <Smartphone color="#3B82F6" />, text: 'Watch on any device' },
                                { icon: <Sparkles color="#8B5CF6" />, text: 'No ads' },
                                { icon: <CheckCircle2 color="#F59E0B" />, text: 'Cancel anytime' }
                            ].map((benefit, i) => (
                                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Box sx={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', p: 1, borderRadius: '8px' }}>
                                        {benefit.icon}
                                    </Box>
                                    <Typography variant="body1" sx={{ fontWeight: 500, color: '#FFFFFF' }}>{benefit.text}</Typography>
                                </Box>
                            ))}
                        </Stack>

                        <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            onClick={handleNextStep}
                            sx={{ py: 2, fontSize: '18px' }}
                        >
                            Continue
                        </Button>
                    </Box>
                );

            case 1:
                return (
                    <Box className="step-content" sx={{ maxWidth: '520px', mx: 'auto' }}>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#FFFFFF' }}>
                            Create your account.
                        </Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 4 }}>
                            Enter your details to start your free journey.
                        </Typography>

                        <Stack spacing={3} sx={{ mb: 4 }}>
                            <TextField
                                fullWidth
                                label="Email"
                                variant="outlined"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                sx={{ backgroundColor: '#141414' }}
                            />
                            <TextField
                                fullWidth
                                label="Password"
                                type="password"
                                variant="outlined"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                sx={{ backgroundColor: '#141414' }}
                            />
                            <TextField
                                fullWidth
                                label="Confirm Password"
                                type="password"
                                variant="outlined"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                sx={{ backgroundColor: '#141414' }}
                            />
                        </Stack>

                        <Typography variant="body2" sx={{ color: '#A1A1AA', mb: 4 }}>
                            Password must be at least 8 characters long and include numbers.
                        </Typography>

                        <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            onClick={handleNextStep}
                            disabled={!email || !password || password !== confirmPassword}
                            sx={{ py: 2, fontSize: '18px', mb: 2 }}
                        >
                            Create Account
                        </Button>

                        <Typography variant="body2" sx={{ textAlign: 'center', color: '#A1A1AA' }}>
                            Already have an account? <span style={{ color: '#FF2D2D', cursor: 'pointer' }}>Sign in</span>
                        </Typography>
                    </Box>
                );

            case 2:
                return (
                    <Box className="step-content">
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, textAlign: 'center', color: '#FFFFFF' }}>
                            Choose your plan.
                        </Typography>
                        <Typography variant="body1" sx={{ color: '#A1A1AA', mb: 6, textAlign: 'center' }}>
                            No charge today. Your trial ends in 3 months.
                        </Typography>

                        <Grid container spacing={4} sx={{ mb: 6 }}>
                            {/* Left Side: Plan Selectors */}
                            <Grid size={{ xs: 12, md: 5 }}>
                                <Stack spacing={2}>
                                    {[
                                        { name: 'Starter', price: '$0', sub: '3 months' },
                                        { name: 'Standard', price: '$9.99', sub: '/ month' },
                                        { name: 'Premium', price: '$15.99', sub: '/ month' }
                                    ].map((plan) => (
                                        <Card
                                            key={plan.name}
                                            onClick={() => updateUrl(2, plan.name)}
                                            sx={{
                                                cursor: 'pointer',
                                                backgroundColor: '#141414',
                                                border: selectedPlan === plan.name ? '2px solid #FF2D2D' : '1px solid #27272A',
                                                transition: 'all 0.2s ease',
                                                '&:hover': { transform: 'scale(1.02)' }
                                            }}
                                        >
                                            <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 3 }}>
                                                <Box>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#FFFFFF' }}>{plan.name}</Typography>
                                                    <Typography variant="body2" sx={{ color: '#A1A1AA' }}>{plan.name} plan</Typography>
                                                </Box>
                                                <Box sx={{ textAlign: 'right' }}>
                                                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#FFFFFF' }}>{plan.price}</Typography>
                                                    <Typography variant="caption" sx={{ color: '#A1A1AA' }}>{plan.sub}</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </Stack>
                            </Grid>

                            {/* Right Side: Detailed Feature List (Inspired by Image) */}
                            <Grid size={{ xs: 12, md: 7 }}>
                                <Card sx={{
                                    backgroundColor: '#141414',
                                    border: '1px solid #27272A',
                                    borderRadius: '16px',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}>
                                    <CardContent sx={{ p: 4, flexGrow: 1 }}>
                                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#FFFFFF', mb: 4, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <Sparkles size={24} color="#FF2D2D" />
                                            ODI {selectedPlan} Experience
                                        </Typography>

                                        <Stack spacing={2.5}>
                                            {PLAN_DETAILS[selectedPlan].map((detail, i) => (
                                                <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                                                    <Box sx={{
                                                        width: 20,
                                                        height: 20,
                                                        borderRadius: '50%',
                                                        border: '2px solid #27272A',
                                                        mt: 0.5,
                                                        flexShrink: 0,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center'
                                                    }}>
                                                        <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#27272A' }} />
                                                    </Box>
                                                    <Typography variant="body1" sx={{ color: '#E4E4E7', lineHeight: 1.4, fontSize: '15px' }}>
                                                        {detail}
                                                    </Typography>
                                                </Box>
                                            ))}
                                        </Stack>
                                    </CardContent>

                                    <Box sx={{
                                        p: 3,
                                        borderTop: '1px solid #27272A',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        backgroundColor: 'rgba(255, 255, 255, 0.02)'
                                    }}>
                                        <Button
                                            variant="text"
                                            sx={{ color: '#A1A1AA', fontWeight: 700, textTransform: 'none', px: 3, py: 1, borderRadius: '20px', border: '1px solid #27272A' }}
                                        >
                                            Edit
                                        </Button>

                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Typography variant="button" sx={{ color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                                                Cancel
                                            </Typography>
                                            <Button
                                                variant="contained"
                                                onClick={handleNextStep}
                                                sx={{
                                                    backgroundColor: '#FFFFFF',
                                                    color: '#0A0A0A',
                                                    borderRadius: '30px',
                                                    px: 4,
                                                    py: 1,
                                                    fontWeight: 800,
                                                    display: 'flex',
                                                    gap: 1.5,
                                                    '&:hover': { backgroundColor: '#E4E4E7' }
                                                }}
                                            >
                                                Start
                                                <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                                                    <CircularProgress
                                                        variant="determinate"
                                                        value={100}
                                                        size={22}
                                                        thickness={6}
                                                        sx={{ color: '#E4E4E7' }}
                                                    />
                                                    <CircularProgress
                                                        variant="determinate"
                                                        value={42}
                                                        size={22}
                                                        thickness={6}
                                                        sx={{
                                                            color: '#0A0A0A',
                                                            position: 'absolute',
                                                            left: 0
                                                        }}
                                                    />
                                                    <Typography
                                                        variant="caption"
                                                        component="div"
                                                        sx={{
                                                            position: 'absolute',
                                                            top: '50%',
                                                            left: '50%',
                                                            transform: 'translate(-50%, -50%)',
                                                            fontSize: '8px',
                                                            fontWeight: 900
                                                        }}
                                                    >
                                                        42
                                                    </Typography>
                                                </Box>
                                            </Button>
                                        </Box>
                                    </Box>
                                </Card>
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <Box sx={{ mt: 6, mb: 2 }}>
                                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#FFFFFF', mb: 3 }}>
                                        Full Plan Comparison
                                    </Typography>
                                    <TableContainer component={Paper} sx={{
                                        backgroundColor: '#141414',
                                        backgroundImage: 'none',
                                        border: '1px solid #27272A',
                                        borderRadius: '16px',
                                        maxHeight: '500px',
                                        '&::-webkit-scrollbar': { width: '8px' },
                                        '&::-webkit-scrollbar-thumb': { backgroundColor: '#27272A', borderRadius: '4px' }
                                    }}>
                                        <Table stickyHeader aria-label="comparison table">
                                            <TableHead>
                                                <TableRow sx={{ '& th': { backgroundColor: '#1A1A1A', borderBottom: '2px solid #27272A', color: '#A1A1AA', fontWeight: 800 } }}>
                                                    <TableCell sx={{ minWidth: 200 }}>Feature</TableCell>
                                                    <TableCell align="center" sx={{ color: selectedPlan === 'Starter' ? '#FF2D2D' : 'inherit' }}>Starter</TableCell>
                                                    <TableCell align="center" sx={{ color: selectedPlan === 'Standard' ? '#FF2D2D' : 'inherit' }}>Standard</TableCell>
                                                    <TableCell align="center" sx={{ color: selectedPlan === 'Premium' ? '#FF2D2D' : 'inherit' }}>Premium</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {COMPARISON_FEATURES.map((row, index) => (
                                                    <TableRow
                                                        key={index}
                                                        sx={{
                                                            '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.02)' },
                                                            '& td': { borderBottom: '1px solid #27272A', py: 2 }
                                                        }}
                                                    >
                                                        <TableCell component="th" scope="row" sx={{ color: '#FFFFFF', fontWeight: 600 }}>
                                                            {row.feature}
                                                        </TableCell>
                                                        <TableCell align="center" sx={{ color: selectedPlan === 'Starter' ? '#FFFFFF' : '#A1A1AA' }}>{row.starter}</TableCell>
                                                        <TableCell align="center" sx={{ color: selectedPlan === 'Standard' ? '#FFFFFF' : '#A1A1AA' }}>{row.standard}</TableCell>
                                                        <TableCell align="center" sx={{ color: selectedPlan === 'Premium' ? '#FFFFFF' : '#A1A1AA' }}>{row.premium}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </Box>
                            </Grid>
                        </Grid>

                        <Box sx={{ mt: 4, backgroundColor: 'rgba(59, 130, 246, 0.1)', p: 2, borderRadius: '8px', mb: 4, display: 'flex', gap: 2, alignItems: 'center', maxWidth: '520px', mx: 'auto' }}>
                            <Shield size={20} color="#3B82F6" />
                            <Typography variant="body2" sx={{ color: '#3B82F6', fontWeight: 500 }}>
                                Secure signup. Cancel anytime before trial ends to avoid charges.
                            </Typography>
                        </Box>
                    </Box>
                );

            case 3:
                return (
                    <Box className="step-content" sx={{ textAlign: 'center', maxWidth: '520px', mx: 'auto' }}>
                        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center' }}>
                            <Box sx={{ p: 2, borderRadius: '50%', backgroundColor: 'rgba(76, 175, 80, 0.1)' }}>
                                <CheckCircle2 size={64} color="#4CAF50" />
                            </Box>
                        </Box>
                        <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, color: '#FFFFFF' }}>
                            Welcome to ODI.
                        </Typography>
                        <Typography variant="h6" sx={{ color: '#A1A1AA', mb: 6, fontWeight: 400 }}>
                            Your account has been created successfully. Your 3-month free trial starts now!
                        </Typography>

                        <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            onClick={() => navigate(`/onboarding?email=${email}`)}
                            sx={{ py: 2, fontSize: '18px' }}
                        >
                            Start Watching
                        </Button>
                    </Box>
                );

            default:
                return null;
        }
    };

    return (
        <Box sx={{ backgroundColor: '#0A0A0A', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Mini Header */}
            <Box sx={{ p: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography
                    variant="h4"
                    onClick={() => navigate('/')}
                    sx={{ fontWeight: 800, color: '#FF2D2D', cursor: 'pointer' }}
                >
                    ODI
                </Typography>
                <Button onClick={() => navigate('/')} sx={{ color: '#FFFFFF' }}>Sign In</Button>
            </Box>

            <Container maxWidth={activeStep === 2 ? "lg" : "sm"} sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', pt: 4, pb: 10, transition: 'max-width 0.3s ease' }}>
                {activeStep < 3 && (
                    <Box sx={{ mb: 8 }}>
                        <Stepper activeStep={activeStep} alternativeLabel>
                            {steps.map((label) => (
                                <Step key={label} sx={{
                                    '& .MuiStepLabel-label': { color: '#A1A1AA' },
                                    '& .MuiStepLabel-label.Mui-active': { color: '#FFFFFF', fontWeight: 700 },
                                    '& .MuiStepLabel-label.Mui-completed': { color: '#FF2D2D' },
                                    '& .MuiStepIcon-root': { color: '#27272A' },
                                    '& .MuiStepIcon-root.Mui-active': { color: '#FF2D2D' },
                                    '& .MuiStepIcon-root.Mui-completed': { color: '#FF2D2D' },
                                }}>
                                    <StepLabel>{label}</StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    </Box>
                )}

                <Box ref={containerRef} sx={{ position: 'relative' }}>
                    {activeStep < 3 && activeStep > 0 && (
                        <IconButton
                            onClick={handleBackStep}
                            sx={{ position: 'absolute', left: activeStep === 2 ? -80 : -60, top: 0, color: '#A1A1AA', display: { xs: 'none', md: 'flex' } }}
                        >
                            <ArrowLeft />
                        </IconButton>
                    )}

                    <Box sx={{ width: '100%' }}>
                        {renderStepContent()}
                    </Box>
                </Box>

                {/* Footer info */}
                <Box sx={{ mt: 'auto', pt: 10, textAlign: 'center' }}>
                    <Stack direction="row" spacing={3} justifyContent="center" sx={{ mb: 2 }}>
                        <Typography variant="caption" sx={{ color: '#27272A', cursor: 'pointer', '&:hover': { color: '#A1A1AA' } }}>Privacy</Typography>
                        <Typography variant="caption" sx={{ color: '#27272A', cursor: 'pointer', '&:hover': { color: '#A1A1AA' } }}>Terms</Typography>
                        <Typography variant="caption" sx={{ color: '#27272A', cursor: 'pointer', '&:hover': { color: '#A1A1AA' } }}>Help Center</Typography>
                    </Stack>
                    <Typography variant="caption" sx={{ color: '#27272A' }}>
                        © {new Date().getFullYear()} ODI Streaming. All rights reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default TrialSignup;
