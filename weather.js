async function getWeather() {
      const city = document.getElementById("city").value;
      const apiKey = "1c0585a9032a651638848a4d05894855"; // 👉 replace with your OpenWeatherMap API key
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data)

        if (data.cod === "404") {
          document.getElementById("result").innerHTML = "City not found!";
        } else {
          document.getElementById("result").innerHTML = `
            <p><strong>${data.name}, ${data.sys.country}</strong></p>
            <p>🌡️ Temp: ${data.main.temp}°C</p>
            <p>☁️ Weather: ${data.weather[0].description}</p>
          `;
        }
      } catch (error) {
        document.getElementById("result").innerHTML = "Error fetching data!";
      }
    }