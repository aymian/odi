import React from 'react';
import { Box, Typography, Container, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { ChevronDown } from 'lucide-react';

const FAQ_DATA = [
    {
        question: 'What is ODI?',
        answer: 'ODI is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.'
    },
    {
        question: 'How much does ODI cost?',
        answer: 'Watch ODI on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from $0 (for 3 months) to $15.99 a month. No extra costs, no contracts.'
    },
    {
        question: 'Can I cancel anytime?',
        answer: 'Yes! ODI is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees.'
    },
    {
        question: 'Do I need a credit card?',
        answer: 'For our 3-month free trial, you DO NOT need a credit card. Simply sign up with your email and start watching instantly. We want everyone to experience the ODI difference before they commit.'
    },
    {
        question: 'What devices are supported?',
        answer: 'ODI supports Smart TVs, iPhone, Android, iPad, Tablets, Laptop, Game Consoles, and even your desktop computer. Basically, anything with a browser and an internet connection.'
    },
];

const FAQ: React.FC = () => {
    return (
        <Box sx={{ py: 10, backgroundColor: '#0A0A0A' }}>
            <Container maxWidth="md">
                <Typography variant="h2" sx={{ fontWeight: 800, textAlign: 'center', mb: 8 }}>
                    Frequently Asked Questions
                </Typography>
                {FAQ_DATA.map((faq, index) => (
                    <Accordion
                        key={index}
                        sx={{
                            backgroundColor: '#141414',
                            mb: 2,
                            border: '1px solid #27272A',
                            backgroundImage: 'none',
                            '&::before': { display: 'none' },
                            '&.Mui-expanded': { border: '1px solid #FF2D2D' }
                        }}
                    >
                        <AccordionSummary
                            expandIcon={<ChevronDown color="#FFFFFF" />}
                            sx={{ p: 2, '& .MuiAccordionSummary-content': { mb: 0 } }}
                        >
                            <Typography variant="h6" sx={{ color: '#FFFFFF', fontWeight: 600 }}>{faq.question}</Typography>
                        </AccordionSummary>
                        <AccordionDetails sx={{ p: 4, pt: 0 }}>
                            <Typography variant="body1" sx={{ color: '#A1A1AA', lineHeight: 1.8 }}>{faq.answer}</Typography>
                        </AccordionDetails>
                    </Accordion>
                ))}
            </Container>
        </Box>
    );
};

export default FAQ;
