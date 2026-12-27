import { Box, useMediaQuery, useTheme, Link } from "@mui/material";
import * as React from 'react';
import Footer from "../components/footer/Footer";

import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';


import { styled } from '@mui/material/styles';

const StyledBox = styled('div')(({ theme }) => ({
  alignSelf: 'center',
  width: '100%',
  height: 400,
  marginTop: theme.spacing(8),
  borderRadius: theme.shape.borderRadius,
  outline: '6px solid',
  outlineColor: 'hsla(220, 25%, 80%, 0.2)',
  border: '1px solid',
  borderColor: theme.palette.grey[200],
  boxShadow: '0 0 12px 8px hsla(220, 25%, 80%, 0.2)',
  backgroundImage: `url(${'/static/screenshots/material-ui/getting-started/templates/dashboard.jpg'})`,
  backgroundSize: 'cover',
  [theme.breakpoints.up('sm')]: {
    marginTop: theme.spacing(10),
    height: 700,
  },
  ...theme.applyStyles('dark', {
    boxShadow: '0 0 24px 12px hsla(210, 100%, 25%, 0.2)',
    backgroundImage: `url(${'/static/screenshots/material-ui/getting-started/templates/dashboard-dark.jpg'})`,
    outlineColor: 'hsla(220, 20%, 42%, 0.1)',
    borderColor: theme.palette.grey[700],
  }),
}));

const About = () => {
  const theme = useTheme();
  const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));

  const [expanded, setExpanded] = React.useState<string | false>(false);


  return (
    
    <Box width={"100%"} height={"100%"}>
      <Box
        sx={{
          display: "flex",
          width: "100%",
          flexDirection: "column",
          alignItems: "center",
          mx: "auto",
          mt: 1,
        }}
      >
        <Container
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pt: { xs: 14, sm: 20 },
          pb: { xs: 8, sm: 12 },
        }}
      >
        <Stack
          spacing={1}
          useFlexGap
          sx={{ alignItems: 'center', width: { xs: '100%', sm: '70%' } }}
        >
          <Typography
            variant="h1"
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              fontSize: 'clamp(3rem, 10vw, 3.5rem)',
            }}
          >
            About&nbsp;BAZE&nbsp;
            <Typography
              component="span"
              variant="h1"
              sx={(theme) => ({
                fontSize: 'inherit',
                color: 'primary.main',
                ...theme.applyStyles('dark', {
                  color: 'primary.light',
                }),
              })}
            >
              TherapyAI
            </Typography>
          </Typography>
          <Typography
            sx={{
              textAlign: 'center',
              color: 'text.light',
              width: { sm: '100%', md: '100%' },
            }}
          >
            BAZE Therapy AI is a cutting-edge mental health platform that leverages advanced artificial 
            intelligence to provide personalized and accessible therapy solutions. Designed to bridge the 
            gap in mental health care, BAZE offers users tailored therapeutic conversations, coping strategies, 
            and emotional support, all within a secure and confidential environment. By combining the expertise 
            of mental health professionals with the power of AI, BAZE Therapy AI delivers real-time insights and 
            interventions, empowering individuals to manage stress, anxiety, and other mental health challenges 
            effectively. Whether seeking daily support or long-term guidance, BAZE Therapy AI is committed to 
            fostering mental well-being for all.
          </Typography>
          
          
        </Stack>
      </Container>
        {/* </Box> */}
        
        <Box sx={{ display: "flex", mx: "auto" }}>
          <img
            src="chat.png"
            alt="chatbot"
            style={{
              display: "flex",
              margin: "auto",
              width: isBelowMd ? "80%" : "60%",
              borderRadius: 20,
              boxShadow: "-5px -5px 105px #64f3d5",
              marginTop: 20,
              marginBottom: 20,
              padding: 10,
            }}
          />
        </Box>

      
      <Accordion defaultExpanded sx={{
    backgroundColor: '#6443d5' }} >
        <AccordionSummary 
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
          
        >
          <Typography>What is the Baze University AI Therapist, and how does it work?</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{
            backgroundColor: '#64f3d5' }}>
          <Typography>
          The Baze University AI Therapist is an AI-powered chatbot that provides personalized mental health support and therapy-like conversations. Using the ChatGPT API, the system helps users manage stress, anxiety, and other mental health challenges by offering tailored advice, coping strategies, and emotional support. The chatbot interacts through natural language, allowing users to engage in confidential and supportive conversations at any time.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion sx={{
    backgroundColor: '#6443d5' }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography>Is the AI Therapist a replacement for a human therapist?</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{
            backgroundColor: '#64f3d5' }}>
          <Typography>
          No, the AI Therapist is designed to complement traditional therapy, not replace it. While it provides helpful tools and emotional support, it cannot offer the same level of care or expertise as a licensed mental health professional. For serious or long-term mental health concerns, it’s recommended to consult a qualified therapist.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion sx={{
    backgroundColor: '#6443d5' }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography>How does the AI Therapist handle user privacy and confidentiality?</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{
            backgroundColor: '#64f3d5' }}>
          <Typography>
          User privacy and confidentiality are top priorities. Conversations with the AI Therapist are encrypted and stored securely, ensuring that personal information remains protected. The system does not share user data with third parties, and interactions are kept anonymous to promote a safe and supportive environment.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion sx={{
    backgroundColor: '#6443d5' }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography>Can I use the AI Therapist for immediate crisis support?</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{
            backgroundColor: '#64f3d5' }}>
          <Typography>
          The AI Therapist is not designed for emergency or crisis situations. While it provides support for managing everyday mental health challenges, it cannot respond effectively to urgent or life-threatening situations. If you are in crisis, we recommend contacting a local mental health professional or emergency services for immediate assistance.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion sx={{
    backgroundColor: '#6443d5' }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography>Can I upload my mental health records or previous therapy notes to the AI Therapist?</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{
            backgroundColor: '#64f3d5' }}>
          <Typography>
          At this time, the Baze University AI Therapist does not support uploading personal health records or therapy notes. The system is designed for conversational support and does not maintain a detailed medical history or documentation. For continuity of care, it’s advisable to share your therapeutic experiences directly with a human therapist when necessary.
          </Typography>
        </AccordionDetails>
      </Accordion>
      </Box> 

      <Footer />
    </Box>
  );
};

export default About;
