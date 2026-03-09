import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#FF2D2D', // ODI Red
    },
    secondary: {
      main: '#3B82F6', // Electric Blue
      light: '#8B5CF6', // Soft Purple
    },
    warning: {
      main: '#F59E0B', // Gold Accent
    },
    background: {
      default: '#0A0A0A', // Deep Black
      paper: '#141414', // Dark Surface
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#A1A1AA',
    },
    divider: '#27272A',
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '64px',
      fontWeight: 800,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '36px',
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h6: {
      fontSize: '18px',
      fontWeight: 600,
    },
    body1: {
      fontSize: '16px',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '14px',
      color: '#A1A1AA',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          fontSize: '16px',
        },
        containedPrimary: {
          background: 'linear-gradient(90deg, #FF2D2D 0%, #8B5CF6 100%)',
          '&:hover': {
            background: 'linear-gradient(90deg, #E62A2A 0%, #7C52DB 100%)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#141414',
          transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
          '&:hover': {
            transform: 'scale(1.05)',
            boxShadow: '0 0 20px rgba(255, 45, 45, 0.3)',
            backgroundColor: '#1F1F1F',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

export default theme;
