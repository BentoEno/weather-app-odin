
export async function fetchWeather(city) {
    const key = '35P6F27KL7VECQ8PHA7QNSLED';
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=${key}&include=current&unitGroup=metric`
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response1.status}`);
            }
        const result = await response.json();
        console.log(result)
        const location = city;
        const currentConditions = result.currentConditions.conditions;
        const currentTemp = result.currentConditions.temp;
        const currentIcon = result.currentConditions.icon;
        const currentTime = result.currentConditions.datetime;

        const todayPrecipProb = result.days[0].precipprob;
        const todayIcon = result.days[0].icon;
        const todayCondition = result.days[0].conditions;
        const todayDescription = result.days[0].description;
        const todayDate = result.days[0].datetime;
        const todayTemp = result.days[0].temp;
        const todayTempMax = result.days[0].tempmax;
        const todayTempMin = result.days[0].tempmin;    
        return {location, currentConditions, currentTemp, currentIcon, currentTime, todayPrecipProb, todayIcon, todayCondition, todayDescription, todayDate, todayTemp, todayTempMax, todayTempMin} 
    } catch (error) {
        console.log(error);
    }
    
}