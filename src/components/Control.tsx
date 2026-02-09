
import type { Metric,Period } from "../App";
import { cities } from "../App";
import { Flex, Text, Button, Grid, GridItem, Box } from "@chakra-ui/react"

type ControlProps = {
    period: Period;
    setPeriod: (p:Period) => void;
    city: any;
    setCity: (city: any) => void;
    metric: Metric;
    setMetric: (m: Metric) => void;
    unit: string;
    setUnit:(u: string) => void;
    windUnit: string;
    setWindUnit:(u: string) => void;
}

const selectStyle = {
  background: "rgba(0,0,0,0.2)", 
  color: "white",
  padding: "10px 16px",
  borderRadius: "lg",
  border: "1px solid",
  borderColor: "whiteAlpha.300",
  width: "100%",
  cursor: "pointer",
  outline: "none",
  _focus: { 
    borderColor: "cyan.400", 
    boxShadow: "0 0 0 1px #00B5D8"
  }
}

export default function Control({ period, setPeriod, city, setCity, metric, setMetric, unit, setUnit, windUnit, setWindUnit }: ControlProps){
    return(
        <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }} gap={6}>    
            {/* 都市の選択 */}
            <GridItem>
                <Box mb={3}>
                    <label htmlFor="city-select" style={{ fontSize: '14px', fontWeight: 'bold', color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        🏙️ 都市を選択
                    </label>
                </Box>
                <select id="city-select" style={selectStyle} value={city.name} onChange={(e) => setCity(cities.find(c => e.target.value === c.name)||cities[0])}>
                    {cities.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}                 
                </select>
            </GridItem>
            
            {/* 指標の選択 */}
            <GridItem>
                <Box mb={3}>
                    <label htmlFor="metric-select" style={{ fontSize: '14px', fontWeight: 'bold', color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        📊 指標を選択
                    </label>
                </Box>
                <select id="metric-select" style={selectStyle} value={metric} onChange={(e) => setMetric(e.target.value as Metric)}>
                    <option value="temperature_2m">気温</option>
                    <option value="apparent_temperature">体感温度</option>
                    <option value="precipitation">降水量</option>
                    <option value="windspeed_10m">風速</option>
                    <option value="temperature_2m_max">最高気温</option>
                    <option value="temperature_2m_min">最低気温</option>
                </select>
            </GridItem>
            
            {/* 期間の選択 */}
            <GridItem>
                <Text fontSize="sm" fontWeight="bold" mb={3}>
                    ⏲️ 期間
                </Text>
                <Flex bg="blackAlpha.400" p={1} borderRadius="lg">
                    <Button flex={1} size="sm" variant="ghost"
                            bg={period === '48h' ? "cyan.600" : "transparent"}
                            boxShadow={period === '48h' ? "0 0 12px rgba(0, 181, 216, 0.5)" : "none"}
                            color="white"
                            onClick={() => setPeriod('48h')}>
                        48時間
                    </Button>
                    <Button flex={1} size="sm" variant="ghost"
                            bg={period === '7d' ? "cyan.600" : "transparent"}
                            boxShadow={period === '7d' ? "0 0 12px rgba(0, 181, 216, 0.5)" : "none"}
                            color="white"
                            onClick={() => setPeriod('7d')}>
                        7日間
                    </Button>
                </Flex>
            </GridItem>
        {/* 単位の選択 */}
            {(metric.includes('temperature'))&&(
            <GridItem>
                <Text fontSize="sm" fontWeight="bold" mb={3} color="whiteAlpha.800">
                    🌡️ 単位
                </Text>
                <Flex bg="blackAlpha.400" p={1} borderRadius="lg">
                    <Button flex={1} size="sm" variant="ghost"
                            bg={unit === '℃' ? "pink.600" : "transparent"}
                            boxShadow={unit === '℃' ? "0 0 12px rgba(213, 63, 140, 0.5)" : "none"}
                            color="white"
                            onClick={() => setUnit('℃')}>
                        ℃
                    </Button>
                    <Button flex={1} size="sm" variant="ghost"
                            bg={unit === '℉' ? "pink.600" : "transparent"}
                            boxShadow={unit === '℉' ? "0 0 12px rgba(213, 63, 140, 0.5)" : "none"}
                            color="white"
                            onClick={() => setUnit('℉')}
                        >
                        ℉
                    </Button>
                </Flex>   
            </GridItem>
            )}
            {/* 風速単位の選択 */}
            {metric === 'windspeed_10m' && (
            <GridItem>
                <Text fontSize="sm" fontWeight="bold" mb={3} color="whiteAlpha.800">                        💨 風速単位
                </Text>
                <Flex bg="blackAlpha.400" p={1} borderRadius="lg">
                    <Button flex={1} size="sm" variant="ghost"
                            bg={windUnit === 'm/s' ? "blue.600" : "transparent"}
                            color="white"
                            onClick={() => setWindUnit('m/s')}>
                        m/s
                    </Button>
                    <Button flex={1} size="sm" variant="ghost"
                            bg={windUnit === 'km/h' ? "blue.600" : "transparent"}
                            color="white"
                            onClick={() => setWindUnit('km/h')}>
                        km/h
                    </Button>
                </Flex>
            </GridItem>
            )}
        </Grid>
    )
}