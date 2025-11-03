export const metadata = {
    title: "Weather Info",
    description: "Server-side rendered weather page",
  };
  

  async function getWeatherData() {

    const weatherData = {
      city: "Cairo",
      temperature: "28°C",
      forecast: "Sunny",
    };
  
    await new Promise((resolve) => setTimeout(resolve, 500));
  
    return weatherData;
  }
  
  export default async function WeatherPage() {
    const data = await getWeatherData();
  
    return (
      <div className="flex flex-col justify-center items-center h-[70vh] space-y-6 text-center">
        <h1 className="text-3xl font-bold text-red-700">Weather Report</h1>
  
        <div className="bg-White-50 p-8 rounded-2xl shadow-md w-80">
          <p className="text-lg text-gray-700">
            <span className="font-semibold">City:</span> {data.city}
          </p>
          <p className="text-lg text-gray-700">
            <span className="font-semibold">Temperature:</span> {data.temperature}
          </p>
          <p className="text-lg text-gray-700">
            <span className="font-semibold">Forecast:</span> {data.forecast}
          </p>
        </div>
      </div>
    );
  }
  