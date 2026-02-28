import axios from 'axios';

// TODO: OpenWeatherMap 에서 발급받은 API 키로 교체하세요
const API_KEY = 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

export const getWeather = async (city) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr'
      }
    });
    return {
      success: true,
      data: {
        city: response.data.name,
        country: response.data.sys.country,
        temp: Math.round(response.data.main.temp),
        feelsLike: Math.round(response.data.main.feels_like),
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind.speed,
        description: response.data.weather[0].description,
        icon: response.data.weather[0].icon,
        iconUrl: `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || '날씨 정보를 가져오는데 실패했습니다.'
    };
  }
};

export const getWeatherByCoords = async (lat, lon) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr'
      }
    });
    return {
      success: true,
      data: {
        city: response.data.name,
        country: response.data.sys.country,
        temp: Math.round(response.data.main.temp),
        feelsLike: Math.round(response.data.main.feels_like),
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind.speed,
        description: response.data.weather[0].description,
        icon: response.data.weather[0].icon,
        iconUrl: `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || '날씨 정보를 가져오는데 실패했습니다.'
    };
  }
};
