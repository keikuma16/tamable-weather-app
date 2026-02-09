import { useEffect, useState } from 'react'
import { Box, Container, Heading, Center, Spinner, Text, Stack, Button } from "@chakra-ui/react"
import { Alert } from "@/components/ui/alert"
import Chart from './components/Chart';
import Control from './components/Control';
import './App.css'
  //選択可能な都市
 export const cities =[
  {name : '東京', lat : 35.680959, lon : 139.767306},
  {name : '大阪', lat : 34.6939, lon : 135.5022},
  {name : '札幌', lat : 43.0620, lon : 141.354368},
  {name : '福岡', lat : 33.590, lon : 130.401},
  {name : '那覇', lat : 26.2123, lon : 127.6792}
 ]as const
 //選択可能な指標
 export type Metric = 'temperature_2m'//気温
              | 'apparent_temperature'//体感温度 
              | 'precipitation' //降水量
              | 'temperature_2m_max'// 最高気温（daily）
              | 'temperature_2m_min'//最低気温(daily)
              | 'windspeed_10m';//風速
 //選択可能な期間
 export type Period = '48h' | '7d'
function App() {
  const [city, setCity] = useState(() => {
    const saved = localStorage.getItem('weather-city');
    return saved ? JSON.parse(saved) : cities[0]
  });
  const [metric, setMetric] = useState<Metric>(() => {
    return (localStorage.getItem('weather-metric') as Metric) || 'temperature_2m'
  });
  const [period, setPeriod] = useState<Period>('7d');
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string|null>(null);
  const [unit, setUnit] = useState(() => {
    return(localStorage.getItem('weather-unit') || '℃')
  });
  const [windUnit, setWindUnit] = useState(() => {
    return(localStorage.getItem('weather-windUnit') || 'm/s')
  })

  //localStrageへの保存
  useEffect(() => {
    localStorage.setItem('weather-city',JSON.stringify(city));
    localStorage.setItem('weather-metric',metric);
    localStorage.setItem('weather-unit',unit);
    localStorage.setItem('weather-windUnit', windUnit);
  },[city, metric, unit, windUnit])

  const fetchWeather = async () =>{
    setLoading(true);//ローディング中に変更
    try{
      //期間を指定
      let days = 0;
      if(period == '48h'){
        days = 2;
      }else{
        days = 7;
      }
      //dailyかhourlyかを判定
      const isDaily = metric.includes('max') || metric.includes('min');
      const dataInterval = isDaily ? 'daily' : 'hourly';
      const unitParam = unit === '℉' ? '&temperature_unit=fahrenheit' : '';
      const windUnitParam = windUnit === 'km/h' ? '&wind_speed_unit=kmh' : '&wind_speed_unit=ms';
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&${dataInterval}=${metric}&forecast_days=${days}${unitParam}${windUnitParam}&precipitation_unit=mm&timezone=auto`; 
      
      const response = await fetch(url);
      if(!response.ok) throw new Error('データの取得に失敗しました')   
      const data = await response.json();
      setWeatherData(data);
    }
    catch(error){
      setError('エラーが発生しました');
    }
    finally{
      setLoading(false);//ローディングをオフにする
    }
  }
  //city,metric,priodが変更されたときfetchWeatherを実行する
  useEffect(() => {
    fetchWeather();
  },[city, metric, period, unit, windUnit])

  return(
    <Box 
      minH="100vh" 
      bg="linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)" 
      color="white" 
      py={10}
    >
      <Container maxW="5xl">
        <Stack gap={8}>
          <Heading 
            as="h1" 
            size="3xl" 
            textAlign="center" 
            color="cyan.400"
            mb={4}
          >
            Weather Forecast
          </Heading>

          <Box minH="10vh" bg="#1a1033"  backdropFilter="blur(10px)" color="white" py={3} borderRadius="2xl">
            <Control
              period={period} setPeriod={setPeriod} 
              city={city} setCity={setCity} 
              metric={metric} setMetric={setMetric} 
              unit={unit} setUnit={setUnit} 
              windUnit={windUnit} setWindUnit={setWindUnit}
            />
          </Box>

          {loading && (
            <Center py={10}>
              <Spinner size="xl" color="cyan.400" />
              <Text ml={4}>データを読み込み中...</Text>
            </Center>
          )}

          {error && (
            <Stack align="center">
              <Alert status="error" title={error} />
              <Button size="sm" onClick={fetchWeather} colorScheme="red" variant="outline">
                再試行する
              </Button>
            </Stack>
          )}
          
          {!loading && weatherData && (
            <Box 
              bg="#1a1033" 
              p={6} 
              borderRadius="2xl" 
              border="1px solid" 
              borderColor="whiteAlpha.300"
            >
              <Chart weatherData={weatherData} metric={metric} unit={unit} windUnit={windUnit}/>
            </Box>
          )}
        </Stack>
      </Container>
    </Box>
  )
}

export default App
