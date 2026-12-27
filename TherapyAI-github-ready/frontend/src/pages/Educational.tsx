// import React from "react";
import { Grid,Typography, Box, Link, List, ListItem } from '@mui/material';
import * as React from 'react';


import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';

const items = [
  {
    // icon: <SettingsSuggestRoundedIcon />,
    link: 'https://www.mentalhealthishealth.us/mental-health-101/',
    link2: 'https://www.nhs.uk/mental-health/conditions/depression-in-adults/symptoms/',
    title: 'Understanding Mental Health',
    desc1: '- Mental Health 101: What You Need to Know',
    desc2: '- Recognizing Signs of Anxiety and Depression',
    // description:
    //   '- Mental Health 101: What You Need to Know. - Recognizing Signs of Anxiety and Depression',
  },
  {
    // icon: <ConstructionRoundedIcon />,
    link: 'https://kidshealth.org/en/teens/stress-tips.html',
    link2: 'https://drwatlington.com/what-is-your-stress-management-plan/',
    title: 'Managing Stress',
    desc1: '- 10 tips to manage stress',
    desc2: '- How to create a stress management plan',
    // description:
    //   'Experience unmatched durability that goes above and beyond with lasting investment.',
  },
  {
    // icon: <ThumbUpAltRoundedIcon />,
    link: 'https://extension.uga.edu/publications/detail.html?number=C1042&title=time-management-10-strategies-for-better-time-management',
    link2: 'https://www.stetson.edu/administration/academic-success/media/STUDY%20SCHEDULE.pdf',
    title: 'Time Management',
    desc1: '- Effective Time Management Strategies',
    desc2: '- Creating a balanced study schedule',
    // description:
    //   'Integrate our product into your routine with an intuitive and easy-to-use interface.',
  },
  {
    link: 'https://www.sutterhealth.org/health/nutrition/eating-well-for-mental-health#:~:text=A%20healthy%2C%20well%2Dbalanced%20diet,can%20slow%20down%20reaction%20time.',
    link2: 'https://www.sleepfoundation.org/sleep-hygiene/bedtime-routine-for-adults',
    // icon: <AutoFixHighRoundedIcon />,
    title: 'Healthy Habits',
    desc1: '- The Role of nutrition in mental health',
    desc2: '- Establishing a healthy sleep routine',
    // description:
    //   'Stay ahead with features that set new standards, addressing your evolving needs better than the rest.',
  },
  {
    link: 'https://www.verywellmind.com/forty-healthy-coping-skills-4586742',
    link2: 'https://www.linkedin.com/pulse/building-resilience-strategies-overcoming-adversity-abu-alif-824tf#:~:text=Resilience%20is%20the%20ability%20to%20adapt%20and%20grow%20through%20difficulties.&text=Embrace%20Growth%3A%20See%20challenges%20as,Prioritize%20self%2Dcare%20and%20relaxation.',
    // icon: <SupportAgentRoundedIcon />,
    title: 'Coping Mechanisms',
    desc1: '- Healthy coping mechanisms for emotional distress',
    desc2: '- Building resilience: Strategies for overcoming adversity',
    // description:
    //   'Count on our responsive customer support, offering assistance that goes beyond the purchase.',
  },
  
];

const Educational = () => {
  return (

    <Box
      id="highlights"
      sx={{
        pt: { xs: 4, sm: 12 },
        pb: { xs: 8, sm: 16 },
        color: 'white',
        // bgcolor: 'grey.900',
      }}
    >
      <Container
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: { xs: 12, sm: 6 },
        }}
      >
        <Box
          sx={{
            width: { sm: '100%', md: '60%' },
            textAlign: { sm: 'left', md: 'center' },
          }}
        >
          <Typography component="h2" variant="h4" gutterBottom>
            Educational Materials
          </Typography>
          <Typography variant="body1" sx={{ color: 'grey.400' }}>
          below, you'll find some carefully curated tools that we believe can help you relax in stressful situations you may find yourself in. please feel free to click any link and get started          </Typography>
        </Box>
        <Grid container spacing={3}>
          {items.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index} sx={{ padding: '20px' }}>
              <Stack
                direction="column"
                component={Card}
                spacing={5}
                useFlexGap
                sx={{
                  color: 'inherit',
                  p: 5,
                  height: '100px',
                  width: '250px',
                  borderColor: 'hsla(220, 25%, 25%, 0.3)',
                  backgroundColor: 'grey.800',
                }}
              >
                <div>
                  <Typography gutterBottom sx={{ fontWeight: 'large' }}>
                    {item.title}
                  </Typography>
                  <Link href={item.link}><Typography variant="body2" sx={{ color: 'grey.400', fontWeight: 'medium' }}>
                    {item.desc1}
                  </Typography></Link>
                  <Link href={item.link2}><Typography variant="body2" sx={{ color: 'grey.400', fontWeight: 'medium' }}>
                    {item.desc2}
                  </Typography></Link>
                  
                
                </div>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>

  );
};

export default Educational;
