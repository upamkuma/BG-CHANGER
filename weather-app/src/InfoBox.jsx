import "./InfoBox.css";

export default function InfoBox({ info }) {
  return (
    <div className="info-box">
      <h2>{info.city}</h2>
      <p>Temperature = {info.temp}°C</p>
      <p>Humidity = {info.humidity}</p>
      <p>Min Temp = {info.minTemp}°C</p>
      <p>Max Temp = {info.maxTemp}°C</p>
      <p>
        Weather is <b>{info.weather}</b> and feels like{" "}
        <b>{info.feelsLike}°C</b>
      </p>
    </div>
  );
}
