
const apiKey = 'YOUR_API_KEY';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

document.addEventListener('DOMContentLoaded', () => {
  const cityBtn = document.getElementById('city-input-btn');
  const geoBtn = document.getElementById('geo-btn');
  const input = document.getElementById('city-input');

  fetchWeatherByCity('Noida');

  cityBtn.addEventListener('click', () => {
    const city = input.value.trim();
    if (!city) {
      alert('Please enter a city name.');
      return;
    }
    fetchWeatherByCity(city);
  });

  geoBtn.addEventListener('click', () => {
    setGeoStatus('Locating…');
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        setGeoStatus('Location found.');
        fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
      },
      err => {
        setGeoStatus('Unable to retrieve location: ' + (err.message || 'permission denied'));
      },
      { timeout: 10000 }
    );
  });
});

function setGeoStatus(text) {
  const el = document.getElementById('geo-status');
  if (!el) return;
  el.textContent = text;
}

async function fetchWeatherByCity(city) {
  toggleLoading(true);
  try {
    const url = `${apiUrl}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok) {
      throw new Error((data && data.message) ? data.message : 'Failed to fetch weather');
    }
    showWeather(data);
  } catch (err) {
    alert('Error: ' + err.message);
    console.error(err);
  } finally {
    toggleLoading(false);
  }
}

async function fetchWeatherByCoords(lat, lon) {
  toggleLoading(true);
  try {
    const url = `${apiUrl}?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&appid=${apiKey}&units=metric`;
    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok) {
      throw new Error((data && data.message) ? data.message : 'Failed to fetch weather');
    }
    showWeather(data);
  } catch (err) {
    alert('Error: ' + err.message);
    console.error(err);
  } finally {
    toggleLoading(false);
  }
}

function toggleLoading(isLoading) {
  const btn = document.getElementById('city-input-btn');
  if (btn) btn.disabled = isLoading;
  const geoBtn = document.getElementById('geo-btn');
  if (geoBtn) geoBtn.disabled = isLoading;
  const status = document.getElementById('geo-status');
  if (status) status.textContent = isLoading ? 'Loading…' : '';
}

function showWeather(data) {
  if (!data || !data.name || !data.main) {
    console.warn('Unexpected API response', data);
    return;
  }

  document.getElementById('city-name').textContent = `${data.name}, ${data.sys && data.sys.country ? data.sys.country : ''}`;
  const now = new Date();
  document.getElementById('date').textContent = now.toLocaleString(undefined, { dateStyle: 'long', timeStyle: 'short' });

  document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById('description').textContent = data.weather && data.weather[0] ? capitalize(data.weather[0].description) : '';
  document.getElementById('wind-speed').textContent = `Wind: ${data.wind && data.wind.speed ? data.wind.speed : '—'} m/s`;

  const container = document.getElementById('weather-info');
  if (container) {
    container.style.display = 'block';
    container.setAttribute('aria-hidden', 'false');
  }

  updateIcons(data);
}

function capitalize(s = '') {
  return s.split(' ').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}

function updateIcons(data) {
  const main = data.weather && data.weather[0] && data.weather[0].main ? data.weather[0].main.toLowerCase() : '';
  const id = data.weather && data.weather[0] && data.weather[0].id ? data.weather[0].id : 0;

  let state = 'clear';
  if (main === 'clouds') state = 'clouds';
  else if (main === 'rain') state = 'rain';
  else if (main === 'drizzle') state = 'drizzle';
  else if (main === 'thunderstorm') state = 'thunder';
  else if (main === 'snow') state = 'snow';
  else if (main === 'mist' || main === 'fog' || main === 'haze') state = 'fog';
  else if (id >= 900 && id <= 962) state = 'wind'; // extreme conditions
  else state = 'clear';

  const icons = document.querySelectorAll('#icon-set .icon');
  icons.forEach(icon => {
    if (icon.dataset.weather === state) {
      icon.style.opacity = '1';
      icon.style.transform = 'scale(1)';
    } else {
      icon.style.opacity = '0.15';
      icon.style.transform = 'scale(.95)';
    }
  });
}