import { useState } from 'react';
import { CloudSun, Search, Droplets, Wind, Gauge, MapPin, Sparkles } from 'lucide-react';

const mockWeatherData = {
  'Pune': { temp: 28, condition: 'Partly Cloudy', humidity: 65, wind: 14, pressure: 1012, icon: '⛅' },
  'Mumbai': { temp: 31, condition: 'Sunny & Humid', humidity: 78, wind: 18, pressure: 1009, icon: '☀️' },
  'Bengaluru': { temp: 24, condition: 'Pleasant Breeze', humidity: 55, wind: 12, pressure: 1015, icon: '🌤️' },
  'Delhi': { temp: 34, condition: 'Clear Sky', humidity: 42, wind: 10, pressure: 1008, icon: '🌞' },
  'London': { temp: 18, condition: 'Light Rain', humidity: 82, wind: 22, pressure: 1018, icon: '🌧️' },
  'New York': { temp: 22, condition: 'Mostly Sunny', humidity: 50, wind: 15, pressure: 1014, icon: '🌤️' },
};

function WeatherSandbox() {
  const [city, setCity] = useState('Pune');
  const [activeWeather, setActiveWeather] = useState(mockWeatherData['Pune']);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    const matchedKey = Object.keys(mockWeatherData).find(
      (k) => k.toLowerCase() === query.toLowerCase()
    );

    if (matchedKey) {
      setCity(matchedKey);
      setActiveWeather(mockWeatherData[matchedKey]);
    } else {
      // Dynamic generated mock for any city
      setCity(query.charAt(0).toUpperCase() + query.slice(1));
      setActiveWeather({
        temp: Math.floor(Math.random() * 15) + 20,
        condition: 'Clear Sky',
        humidity: Math.floor(Math.random() * 30) + 45,
        wind: Math.floor(Math.random() * 15) + 8,
        pressure: 1013,
        icon: '🌤️',
      });
    }
    setSearchQuery('');
  };

  return (
    <div className="sandbox-card glass-card">
      <div className="sandbox-header">
        <div className="sandbox-title">
          <CloudSun size={18} className="text-cyan" />
          <h4>Live Weather API Sandbox</h4>
        </div>
        <span className="sandbox-badge"><Sparkles size={12} /> Interactive Sandbox</span>
      </div>

      <div className="sandbox-body weather-sandbox-layout">
        <form className="weather-search-bar" onSubmit={handleSearch}>
          <div className="search-input-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search city (e.g. Pune, Mumbai, London)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-sandbox">Search</button>
        </form>

        <div className="city-pills">
          {Object.keys(mockWeatherData).map((c) => (
            <button
              key={c}
              type="button"
              className={`city-pill ${city === c ? 'active' : ''}`}
              onClick={() => {
                setCity(c);
                setActiveWeather(mockWeatherData[c]);
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="weather-display-card">
          <div className="weather-main-info">
            <div className="city-location">
              <MapPin size={18} className="text-gold" />
              <span>{city}</span>
            </div>
            <div className="weather-temp-badge">
              <span className="weather-icon">{activeWeather.icon}</span>
              <span className="temp-number">{activeWeather.temp}°C</span>
            </div>
            <span className="weather-condition-text">{activeWeather.condition}</span>
          </div>

          <div className="weather-metrics-grid">
            <div className="weather-metric-item">
              <Droplets size={16} className="text-cyan" />
              <div className="metric-details">
                <span className="metric-label">Humidity</span>
                <span className="metric-val">{activeWeather.humidity}%</span>
              </div>
            </div>

            <div className="weather-metric-item">
              <Wind size={16} className="text-cyan" />
              <div className="metric-details">
                <span className="metric-label">Wind Speed</span>
                <span className="metric-val">{activeWeather.wind} km/h</span>
              </div>
            </div>

            <div className="weather-metric-item">
              <Gauge size={16} className="text-cyan" />
              <div className="metric-details">
                <span className="metric-label">Pressure</span>
                <span className="metric-val">{activeWeather.pressure} hPa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherSandbox;
