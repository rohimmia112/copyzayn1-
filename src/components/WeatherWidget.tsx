import { useEffect, useState } from "react";

interface Weather {
  temp: string;
  condition: string;
  location: string;
}

const WeatherWidget = () => {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Get user's location
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });

        const { latitude, longitude } = position.coords;
        
        // Fetch weather data using wttr.in
        const response = await fetch(
          `https://wttr.in/${latitude},${longitude}?format=j1`
        );
        const data = await response.json();
        
        setWeather({
          temp: `${data.current_condition[0].temp_C}°C`,
          condition: data.current_condition[0].weatherDesc[0].value,
          location: data.nearest_area[0].areaName[0].value,
        });
      } catch (error) {
        // Fallback to generic location
        try {
          const response = await fetch("https://wttr.in/?format=j1");
          const data = await response.json();
          setWeather({
            temp: `${data.current_condition[0].temp_C}°C`,
            condition: data.current_condition[0].weatherDesc[0].value,
            location: "Your Location",
          });
        } catch {
          setWeather(null);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return (
      <div className="backdrop-blur-md bg-accent/30 border border-border px-6 py-3 text-sm">
        Loading weather...
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div className="backdrop-blur-md bg-accent/30 border border-border px-6 py-3 text-sm">
      <div className="flex items-center gap-3">
        <span className="text-secondary">{weather.location}</span>
        <span className="text-primary font-medium">{weather.temp}</span>
        <span className="text-secondary">{weather.condition}</span>
      </div>
    </div>
  );
};

export default WeatherWidget;
