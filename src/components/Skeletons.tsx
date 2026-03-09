import React from 'react';
import { Box, Skeleton, Grid, Container, Stack } from '@mui/material';

// Common styles for skeletons
const skeletonSx = {
    bgcolor: '#1F1F1F',
    '&::after': {
        background: 'linear-gradient(90deg, transparent, #2A2A2A, transparent)',
    },
    borderRadius: '12px'
};

export const MovieCardSkeleton = () => (
    <Box sx={{ width: { xs: 180, md: 240 }, mr: 2 }}>
        <Skeleton variant="rectangular" height={360} sx={skeletonSx} animation={false} />
        <Box sx={{ pt: 1 }}>
            <Skeleton width="80%" sx={{ ...skeletonSx, mt: 1 }} />
            <Skeleton width="40%" sx={{ ...skeletonSx, mt: 1 }} />
        </Box>
    </Box>
);

export const MovieRowSkeleton = ({ title = "Loading Section" }) => (
    <Box sx={{ mb: 6, pl: { xs: 2, md: 4 } }}>
        <Skeleton width="250px" height={40} sx={{ ...skeletonSx, mb: 2 }} />
        <Box sx={{ display: 'flex', overflow: 'hidden' }}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <MovieCardSkeleton key={i} />
            ))}
        </Box>
    </Box>
);

export const HeroSkeleton = () => (
    <Box sx={{
        position: 'relative',
        height: '85vh',
        width: '100%',
        mb: 8,
        display: 'flex',
        alignItems: 'center',
        px: { xs: 4, md: 10 }
    }}>
        <Skeleton
            variant="rectangular"
            width="100%"
            height="100%"
            sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                zIndex: -1,
                bgcolor: '#0f0f0f',
                borderRadius: 0
            }}
            animation={false}
        />
        <Box sx={{ maxWidth: '640px', width: '100%' }}>
            <Skeleton width="60%" height={80} sx={{ ...skeletonSx, mb: 2 }} />
            <Skeleton width="40%" height={30} sx={{ ...skeletonSx, mb: 2 }} />
            <Skeleton width="90%" height={20} sx={{ ...skeletonSx, mb: 1 }} />
            <Skeleton width="85%" height={20} sx={{ ...skeletonSx, mb: 4 }} />
            <Stack direction="row" spacing={2}>
                <Skeleton width={150} height={56} sx={skeletonSx} variant="rounded" />
                <Skeleton width={150} height={56} sx={skeletonSx} variant="rounded" />
            </Stack>
        </Box>
    </Box>
);

export const BrowseSkeleton = () => (
    <Box sx={{ bgcolor: '#0A0A0A', minHeight: '100vh', pb: 10 }}>
        <HeroSkeleton />
        <MovieRowSkeleton title="Trending Now" />
        <MovieRowSkeleton title="Top Rated" />
        <MovieRowSkeleton title="Popular" />
    </Box>
);

export const OnboardingSkeleton = () => (
    <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <Skeleton width="80%" height={60} sx={{ ...skeletonSx, mx: 'auto', mb: 4 }} />
        <Skeleton width="60%" height={30} sx={{ ...skeletonSx, mx: 'auto', mb: 8 }} />
        <Grid container spacing={2}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                <Grid size={4} key={i}>
                    <Skeleton variant="rectangular" width="100%" height={180} sx={skeletonSx} />
                </Grid>
            ))}
        </Grid>
        <Skeleton width="100%" height={56} sx={{ ...skeletonSx, mt: 6 }} />
    </Container>
);

export const TrialSignupSkeleton = () => (
    <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 5 }}>
                <Skeleton width="70%" height={50} sx={{ ...skeletonSx, mb: 2 }} />
                <Skeleton width="90%" height={25} sx={{ ...skeletonSx, mb: 6 }} />
                <Stack spacing={2}>
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} width="100%" height={100} sx={skeletonSx} />
                    ))}
                </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
                <Skeleton variant="rectangular" width="100%" height={500} sx={skeletonSx} />
            </Grid>
        </Grid>
    </Container>
);
export const CastSkeleton = () => (
    <Box sx={{ display: 'flex', overflow: 'hidden', gap: 2, py: 2 }}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
            <Box key={i} sx={{ minWidth: 120, textAlign: 'center' }}>
                <Skeleton variant="circular" width={100} height={100} sx={{ ...skeletonSx, mx: 'auto', mb: 1 }} />
                <Skeleton width="80%" sx={{ ...skeletonSx, mx: 'auto' }} />
                <Skeleton width="60%" sx={{ ...skeletonSx, mx: 'auto', mt: 0.5 }} />
            </Box>
        ))}
    </Box>
);

export const MovieDetailsSkeleton = () => (
    <Box sx={{ bgcolor: '#0A0A0A', minHeight: '100vh', pb: 10 }}>
        <HeroSkeleton />
        <Container maxWidth="xl" sx={{ mt: -10, position: 'relative', zIndex: 10 }}>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 3 }} sx={{ display: { xs: 'none', md: 'block' } }}>
                    <Skeleton variant="rectangular" height={400} sx={skeletonSx} />
                </Grid>
                <Grid size={{ xs: 12, md: 9 }}>
                    <Skeleton width="40%" height={40} sx={{ ...skeletonSx, mb: 4 }} />
                    <CastSkeleton />
                    <MovieRowSkeleton title="More Like This" />
                </Grid>
            </Grid>
        </Container>
    </Box>
);
