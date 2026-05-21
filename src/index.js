import './styles.css';

import { fetchWeather } from "./fetchWeather.js";
export { fetchWeather }

const makassar = await fetchWeather('makassar');
console.log(makassar)