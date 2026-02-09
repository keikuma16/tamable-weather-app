import type { Metric } from "../App";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Box, Text } from "@chakra-ui/react";

type ChartProps = {
        weatherData: any;
        metric: Metric;
        unit: string;
        windUnit: string;
    };


export default function Chart({weatherData, metric, unit, windUnit}:ChartProps ){
    
    //データの変換
  const formatWeatherData = (jsonData:any, metric:Metric) => {
    const source = jsonData.hourly || jsonData.daily

    if(!source || !source[metric]){
      return [];
    }

    return source.time.map((t: string, index: number) => ({
      time: t,
      value: source[metric][index]
    }))
  }
  
  //横軸の変換
  const formatXAxis = (tickItem: string) => {
    return new Date(tickItem).toLocaleString('ja-JP', {
      month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
    });
  };

  const metricNames: Record<string, string> = {
  temperature_2m: '気温',
  apparent_temperature: '体感温度',
  precipitation: '降水量',
  windspeed_10m: '風速',
  temperature_2m_max: '最高気温',
  temperature_2m_min: '最低気温'
  };
 
  const getUnit = () => {
    if(metric == 'precipitation')return 'mm';
    else if(metric == 'windspeed_10m')return windUnit;
    else{return unit};
  }
  const currentUnit=getUnit();
  console.log(currentUnit);
    
    return(
          <Box position="relative" w="full" h="420px" mt={4}>
            <Text 
              position="absolute" 
              top="-20px" 
              left="45px" 
              fontSize="xs" 
              color="whiteAlpha.600"
              fontWeight="bold"
            >
              {currentUnit}
            </Text>
            <ResponsiveContainer>
              <LineChart data={formatWeatherData(weatherData, metric)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" tickFormatter={formatXAxis} />
              <YAxis/>
              <Tooltip />
              <Legend/>
              <Line name={metricNames[metric]} type="monotone" dataKey="value" stroke="#8884d8" />
              </LineChart>
            </ResponsiveContainer>
          </Box>
    );
}