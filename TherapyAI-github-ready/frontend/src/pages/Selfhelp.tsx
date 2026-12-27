import { Grid,Typography, Box, Link, List, ListItem } from '@mui/material';
import * as React from 'react';


import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';


const items = [
  {
    link: 'https://www.youtube.com/embed/1HwJOI-ICmk?si=qFii5vxwiE_HRpuw',
  },
  {
    link: 'https://www.youtube.com/embed/z6X5oEIg6Ak?si=tedICQcU3LkxU_cV',
  },
  {
    link: 'https://www.youtube.com/embed/bvdzTs0m510?si=OMuzgMJVxxjpovBa',
    
  },
  {
    link: 'https://www.youtube.com/embed/tEmt1Znux58?si=rf4zftpUDdZRd7xV',
    
  },
  {
    link: 'https://www.youtube.com/embed/hJbRpHZr_d0?si=cFJLItDaVpLlfa3i',
    
  },
  {
    link: 'https://www.youtube.com/embed/fFKVb2lwt1c?si=EBVBySH8-n2Lbm4_',
    
  },
  
];
const Selfhelp = () => {
  return( 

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
            width: { sm: '100%', md: '80%' },
            textAlign: { sm: 'left', md: 'center' },
          }}
        >
          <Typography component="h2" variant="h4" gutterBottom>
            Self Help Tools
          </Typography>
          <Typography variant="body1" sx={{ color: 'grey.400' }}>
          below, you'll find some carefully curated videos that we believe can
          help you relax in stressful situations you may fond yourself in.
          please feel free to click any link and get started </Typography>
        </Box>
        <Grid container spacing={3}>
          {items.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index} sx={{ padding: '10px' }}>
              <Stack
                direction="column"
                component={Card}
                spacing={5}
                useFlexGap
                sx={{
                  color: 'inherit',
                  // p: 5,
                  height: '300px',
                  width: '300px',
                  borderColor: 'hsla(220, 25%, 25%, 0.3)',
                  backgroundColor: 'grey.800',
                }}
              >
                <div>

                  <iframe
                    width="300"
                    height="300"
                    src={item.link}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Embedded youtube"
                  />  

     
                
                </div>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>

  )
};

export default Selfhelp;


