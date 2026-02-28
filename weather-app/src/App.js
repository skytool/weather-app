import React, { useState, useEffect } from 'react';
import { Container, TextField, Button, Box, Typography, CircularProgress, Alert } from '@mui/material';
import { Search } from '@mui/icons-material';
import WeatherCard from './components/WeatherCard';
import { getWeather, getWeatherByCoords } from './api/weather';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [premiumMode, setPremiumMode] = useState(false);

  // 현재 위치 기반 날씨 가져오기
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const result = await getWeatherByCoords(
            position.coords.latitude,
            position.coords.longitude
          );
          if (result.success) {
            setWeatherData(result.data);
          } else {
            setError(result.error);
          }
        },
        () => {
          setError('위치 권한이 거부되었습니다. 도시명을 검색해주세요.');
        }
      );
    }
  }, []);

  // 날씨 검색
  const handleSearch = async () => {
    if (!city.trim()) return;
    
    setLoading(true);
    setError('');
    
    const result = await getWeather(city);
    
    if (result.success) {
      setWeatherData(result.data);
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  // 엔터키 검색 지원
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="App">
      <Container maxWidth="sm" sx={{ py: 4 }}>
        {/* 헤더 */}
        <Box textAlign="center" mb={4}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            ☀️ 날씨 앱
          </Typography>
          <Typography variant="body1" color="text.secondary">
            실시간 날씨 정보를 확인하세요
          </Typography>
        </Box>

        {/* 검색창 */}
        <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
          <TextField
            fullWidth
            placeholder="도시명 입력 (예: 서울, 부산)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
            variant="outlined"
            size="medium"
          />
          <Button
            variant="contained"
            size="large"
            onClick={handleSearch}
            disabled={loading}
            sx={{ minWidth: '100px' }}
          >
            {loading ? <CircularProgress size={24} /> : <Search />}
          </Button>
        </Box>

        {/* 에러 메시지 */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {/* 날씨 카드 */}
        {loading ? (
          <Box textAlign="center" py={5}>
            <CircularProgress size={60} />
          </Box>
        ) : (
          weatherData && <WeatherCard data={weatherData} />
        )}

        {/* 프리미엄 유도 배너 */}
        {!premiumMode && (
          <Box
            sx={{
              mt: 4,
              p: 3,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '15px',
              color: 'white',
              textAlign: 'center'
            }}
          >
            <Typography variant="h6" gutterBottom>
              🚀 프리미엄 기능 업그레이드
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              시간별 예보 • 주간 예보 • 날씨 알림 • 광고 제거
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                background: 'white',
                color: '#667eea',
                fontWeight: 'bold',
                '&:hover': { background: '#f0f0f0' }
              }}
              onClick={() => setPremiumMode(true)}
            >
              월 $1.99 로 시작하기
            </Button>
          </Box>
        )}

        {/* 광고 영역 (예시) */}
        <Box sx={{ mt: 4, p: 2, bgcolor: '#f5f5f5', borderRadius: '10px', textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            📍 광고 영역 - Google AdSense
          </Typography>
          <Typography variant="caption" color="text.secondary">
            (실제 광고 코드를 여기에 삽입하세요)
          </Typography>
        </Box>
      </Container>
    </div>
  );
}

export default App;
