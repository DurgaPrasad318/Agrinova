const express = require('express');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const NodeCache = require('node-cache');
require('dotenv').config(); // This line is crucial

console.log('Environment variables loaded:');
console.log('PORT:', process.env.PORT);
console.log('API Key present:', !!process.env.OPENWEATHER_API_KEY);
console.log('API Key length:', process.env.OPENWEATHER_API_KEY ? process.env.OPENWEATHER_API_KEY.length : 0);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Cache for weather data (5 minutes TTL)
const weatherCache = new NodeCache({ stdTTL: 300 });

// Weather API endpoint
app.get('/api/weather', async (req, res) => {
  try {
    const { lat, lon, location, units = 'metric' } = req.query;
    
    // Check cache first
    const cacheKey = `${lat}-${lon}-${location}-${units}`;
    const cachedData = weatherCache.get(cacheKey);
    if (cachedData) {
      return res.json(cachedData);
    }
    
    let coordinates = { lat, lon };
    
    // If no coordinates provided, geocode the location
    if (!lat && !lon && location) {
      const geocodeUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(location)}&limit=1&appid=${process.env.OPENWEATHER_API_KEY}`;
      const geocodeResponse = await fetch(geocodeUrl);
      const geocodeData = await geocodeResponse.json();
      
      if (geocodeData && geocodeData.length > 0) {
        coordinates = {
          lat: geocodeData[0].lat,
          lon: geocodeData[0].lon
        };
      } else {
        return res.status(404).json({ error: 'Location not found' });
      }
    }
    
    // Fetch current weather
   const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${coordinates.lat}&lon=${coordinates.lon}&units=${units}&appid=${process.env.process.env.OPENWEATHER_API_KEY}`;
    const weatherResponse = await fetch(weatherUrl);
    
    if (!weatherResponse.ok) {
      throw new Error(`Weather API error: ${weatherResponse.status}`);
    }
    
    const weatherData = await weatherResponse.json();
    
    // Fetch forecast
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${coordinates.lat}&lon=${coordinates.lon}&units=${units}&appid=${process.env.process.env.OPENWEATHER_API_KEY}`;
    const forecastResponse = await fetch(forecastUrl);
    
    if (!forecastResponse.ok) {
      throw new Error(`Forecast API error: ${forecastResponse.status}`);
    }
    
    const forecastData = await forecastResponse.json();
    
    // Process the data
    const responseData = {
      current: weatherData,
      forecast: forecastData,
      location: location || `Lat: ${coordinates.lat.toFixed(2)}, Lon: ${coordinates.lon.toFixed(2)}`
    };
    
    // Cache the response
    weatherCache.set(cacheKey, responseData);
    
    res.json(responseData);
  } catch (error) {
    console.error('Weather API error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});