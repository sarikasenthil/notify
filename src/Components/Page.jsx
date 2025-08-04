import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Grid,
  Stack,
} from '@mui/material';

const Page = () => {
  return (
    <Box sx={{ bgcolor: '#ffffff', minHeight: '100vh', px:20 }}>
    
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#fff', color: '#000' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            snap
          </Typography>
          <Stack direction="row" spacing={5} alignItems="center">
            <Typography variant="body1">Features</Typography>
            <Typography variant="body1">Company</Typography>
            <Typography variant="body1">Careers</Typography>
            <Typography variant="body1">About</Typography>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Button variant="text">Login</Button>
            <Button
              variant="outlined"
              sx={{ borderRadius: '20px', textTransform: 'none'}}>Register
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      
      <Grid container spacing={4} alignItems="center" justifyContent="center" sx={{ p: 10 }}>
        
        <Grid item xs={12} md={10}>
          <Typography variant="h2" fontWeight="bold" sx={{ mb: 3 }}>Make <br />
            remote work
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, color: 'gray' }}>
            Get your team in sync, no matter your location. <br />
            Streamline processes, create team rituals, and <br />
            watch productivity soar.
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              bgcolor: '#000',
              color: '#fff',
              borderRadius: '12px',
              px: 4,
              textTransform: 'none',
              '&:hover': { bgcolor: '#333' },
            }}>Learn more
          </Button>
        </Grid>

       
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src="/man.png" 
            alt="hero graphic"
            sx={{
              width: '100%',
              maxWidth: 600,
              borderRadius: '12px',
            }}
          />
        </Grid>
      </Grid>

     
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Stack
          direction="row"
          spacing={8}
          justifyContent="center"
          alignItems="center"
          flexWrap="wrap"
        >
          <Box component="img" src="pic1.png" alt="databiz" sx={{ height: 30 }} />
          <Box component="img" src="pic2.png" alt="audiophile" sx={{ height: 40 }} />
          <Box component="img" src="pic3.png" alt="meet" sx={{ height: 30 }} />
          <Box component="img" src="pic4.png" alt="maker" sx={{ height: 30 }} />
        </Stack>
      </Box>
    </Box>
  );
};

export default Page;
