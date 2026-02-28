import React from 'react';
import { Card, CardContent, Typography, Box, Grid } from '@mui/material';

const WeatherCard = ({ data }) => {
  if (!data) return null;

  // 날씨 배경 그라디언트
  const getBackground = () => {
    const desc = data.description.toLowerCase();
    if (desc.includes('맑음') || desc.includes('clear')) {
      return 'linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)';
    } else if (desc.includes('비') || desc.includes('rain')) {
      return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    } else if (desc.includes('흐림') || desc.includes('cloud')) {
      return 'linear-gradient(135deg, #BBD2C5 0%, #536976 100%)';
    }
    return 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)';
  };

  return (
    <Card
      sx={{
        maxWidth: 400,
        margin: '20px auto',
        background: getBackground(),
        color: 'white',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        borderRadius: '20px'
      }}
    >
      <CardContent sx={{ textAlign: 'center', padding: '30px' }}>
        <Typography variant="h4" gutterBottom>
          {data.city}, {data.country}
        </Typography>
        
        <img 
          src={data.iconUrl} 
          alt={data.description}
          style={{ width: '100px', height: '100px' }}
        />
        
        <Typography variant="h2" sx={{ fontWeight: 'bold', my: 2 }}>
          {data.temp}°C
        </Typography>
        
        <Typography variant="h6" sx={{ mb: 3, textTransform: 'capitalize' }}>
          {data.description}
        </Typography>

        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={4}>
            <Box>
              <Typography variant="body2">체감온도</Typography>
              <Typography variant="h6">{data.feelsLike}°C</Typography>
            </Box>
          </Grid>
          <Grid item xs={4}>
            <Box>
              <Typography variant="body2">습도</Typography>
              <Typography variant="h6">{data.humidity}%</Typography>
            </Box>
          </Grid>
          <Grid item xs={4}>
            <Box>
              <Typography variant="body2">풍속</Typography>
              <Typography variant="h6">{data.windSpeed}m/s</Typography>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
