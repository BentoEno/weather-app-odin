import './styles.css';

export * from "./weatherDOM.js"

import { fetchWeather } from "./fetchWeather.js";
import * as weatherDOM from "./weatherDOM.js"

export { fetchWeather }

const makassar = await fetchWeather('makassar');
console.log(makassar)