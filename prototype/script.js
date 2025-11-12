const container = document.querySelector(".container");
const form = document.getElementById("form");
const input = document.getElementById("input");
const APIkey = 'a7cce32072f4ec7806ef1304cc98f7a7';


form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const city = input.value;

    fetch( `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIkey}&units=metric`)
    .then(response => response.json())
    .then(data => {
        console.log(data);
        container.innerHTML = `
            <h1>${data.name}</h1>
            <p>${data.weather[0].description}</p>
            <p>temp: ${data.main.temp}°C</p>
            <p>humidity: ${data.main.humidity}%</p>
        `;
    });
})