import SearchBox from './SearchBox';
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Wonderland",
        feelslike:24.84,
        temp: 25.05,
        tempMin: 24.04,
        tempMax: 24.05,
        humidity: 48,
        weather: "haze",
    } );

    let updateInfo = ( newInfo ) => {
        setWeatherInfo(newInfo);
    };

    return (
        <div style={{ textAlign: "center"}}>
            <h2>SkyGaze-Weather Forecasts & Live Updates</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo} />
        </div>
    );
}