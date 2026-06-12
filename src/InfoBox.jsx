import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import CloudIcon from '@mui/icons-material/Cloud';



export default function InfoBox({ info }) {
    const CLOUDY_URL = "https://images.unsplash.com/photo-1564932319746-a617dab0b940?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const HOT_URL = "https://images.unsplash.com/photo-1546274527-9327167dc1f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGhvdCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const COLD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const RAINY_URL = "https://images.unsplash.com/photo-1493314894560-5c412a56c17c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFpbnklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    const INI_URL = "https://images.unsplash.com/photo-1542923910-f391dea9f674?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3VubnklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    return (
        <div className="infoBox">
            <h2>Weather Information - <i>{info.weather}</i></h2>
            <div className='infoCard'>
                <Card sx={{ maxWidth: 400 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image= {info.humidity > 80 ? RAINY_URL : info.temp > 30 ? HOT_URL : info.temp < 20 ? COLD_URL : info.weather === "clear sky" ? INI_URL : CLOUDY_URL}
                        title="WEATHER IMAGE"
                        className='weather-image'
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                        {info.city}  {
                            info.humidity > 80 ? <ThunderstormIcon/> : info.temp > 30 ? <WbSunnyIcon/> : info.temp < 20 ? <AcUnitIcon/> : info.weather === "clear sky" ? <WbSunnyIcon/> : <CloudIcon/>
                        }
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        Temperature: {info.temp}°C<br />
                        Feels Like: {info.feelslike}°C<br />
                        Max Temp: {info.temp_max}°C<br />
                        Min Temp: {info.temp_min}°C<br />
                        Humidity: {info.humidity}%<br />
                        <p>The weather can be described as <i>{info.weather}</i> and feels like {info.feelslike}°C.</p>

                        </Typography>
                    </CardContent>
                </Card>
            </div>
           
        </div>
    );
}