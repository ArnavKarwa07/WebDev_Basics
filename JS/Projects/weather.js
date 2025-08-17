const weatherform = document.querySelector(".weatherform");
const cityinput = document.querySelector(".cityinput");
const card = document.querySelector(".card");

const apikey = "db2cda68e5d887f64f6b1c902b53c80b";

weatherform.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityinput.value;
  if (city) {
    try {
      const weatherdata = await getWeatherData(city);
      displayWeatherInfo(weatherdata);
    } catch (error) {
      console.log(error);
      displayError(error);
    }
  } else {
    displayError("Please enter a city");
  }
});

async function getWeatherData(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;

  const response = await fetch(apiUrl);
  console.log(response);

  if (!response.ok) {
    throw new Error(`Error fetching data: ${response.statusText}`);
  }
  return await response.json();
}

function displayWeatherInfo(data) {
  const {
    name: city,
    main: { temp, humidity },
    weather: [{ description, id }],
  } = data;
  card.textContent = "";
  card.style.display = "flex";

  const citydisplay = document.createElement("h1");
  const tempdisplay = document.createElement("p");
  const humiditydisplay = document.createElement("p");
  const descdisplay = document.createElement("p");
  const weatheremoji = document.createElement("p");

  citydisplay.textContent = `${city}`;
  tempdisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
  humiditydisplay.textContent = `Humidity: ${humidity}%`;
  descdisplay.textContent = description;
  weatheremoji.textContent = getWeatherEmoji(id);

  citydisplay.classList.add("citydisplay");
  tempdisplay.classList.add("tempdisplay");
  humiditydisplay.classList.add("humiditydisplay");
  descdisplay.classList.add("descdisplay");
  weatheremoji.classList.add("weatheremoji");

  card.appendChild(citydisplay);
  card.appendChild(tempdisplay);
  card.appendChild(humiditydisplay);
  card.appendChild(descdisplay);
  card.appendChild(weatheremoji);
}

function getWeatherEmoji(weatherId) {
  switch (true) {
    case weatherId >= 200 && weatherId < 300:
      return "⛈️";
    case weatherId >= 300 && weatherId < 600:
      return "🌧️";
    case weatherId >= 600 && weatherId < 700:
      return "❄️";
    case weatherId >= 700 && weatherId < 800:
      return "🌫️";
    case weatherId == 800:
      return "☀️";
    case weatherId >= 801 && weatherId <= 802:
      return "⛅";
    case weatherId >= 803 && weatherId <= 804:
      return "☁️";
    default:
      return "⁉️❓";
  }
}

function displayError(message) {
  const errordisplay = document.createElement("p");
  errordisplay.textContent = message;
  errordisplay.classList.add("errordisplay");

  card.textContent = "";
  card.style.display = "flex";
  card.appendChild(errordisplay);
}
