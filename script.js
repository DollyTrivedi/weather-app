function getWeather() {
    const location = document.getElementById("locationInput").value;
    const resultDiv = document.getElementById("weatherResult");

    if (location === "") {
        resultDiv.innerHTML = "❌ Please enter a location";
        return;
    }

    const apiKey = "YOUR_API_KEY_HERE"; // Replace with your actual API key
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                resultDiv.innerHTML = "❌ Location not found";
            } else {
                resultDiv.innerHTML = `
                    <p><strong>📍 Location:</strong> ${data.location.name}, ${data.location.country}</p>
                    <p><strong>🌡 Temperature:</strong> ${data.current.temp_c} °C</p>
                    <p><strong>☁ Condition:</strong> ${data.current.condition.text}</p>
                `;
            }
        })
        .catch(error => {
            resultDiv.innerHTML = "⚠ Error fetching data";
        });
}
