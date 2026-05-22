import { fetchWeather } from "./index.js";

const body = document.querySelector('body');
const main = document.getElementById('main');
const currentDiv = document.querySelector('.current');
const precipProb = document.querySelector('.precipProb');
const todayDiv = document.querySelector('.today');
const form = document.querySelector('form');
const search = document.getElementById('search');
const btn = document.querySelector('button');

async function showWeather(city) {
    precipProb.innerHTML = '';
    todayDiv.innerHTML = '';

    const data = await fetchWeather(city);

    body.className = data.todayIcon;
    precipProb.className = `precipProb ${data.todayIcon}`;
    todayDiv.className = `today ${data.todayIcon}`;

    // PrecipProb DOM
    const rainIcon = await import(`./asset/icon/${data.todayIcon}.svg`).then((svg) => {return svg.default})
    const rainImg = document.createElement('img');
    const rainFullText = document.createElement('p');

    rainImg.src = rainIcon;
    const rainText = `Rain:`;
    const rainProb = data.todayPrecipProb;
    rainFullText.textContent = `${rainText} ${rainProb}%`;
    precipProb.append(rainImg, rainFullText);

    // Today DOM
    const location = document.createElement('div');
    const todayImg = document.createElement('img');
    const condition = document.createElement('h1');
    const temp = document.createElement('h2');
    const localTime = document.createElement('p');

    const str = `${data.location}`;
    location.textContent = str.charAt(0).toUpperCase() + str.slice(1);
    location.className = 'location';
    todayImg.src = rainIcon;
    condition.textContent = `${data.todayCondition}`;
    temp.textContent = `${data.todayTemp}°C`
    localTime.textContent = `local time: ${data.currentTime}`;
    todayDiv.append(location, todayImg, condition, temp, localTime)
}

btn.addEventListener('click', event => {
    event.preventDefault();
    const query = search.value.trim();
    showWeather(query);
})