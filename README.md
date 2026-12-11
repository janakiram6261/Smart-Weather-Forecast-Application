# 🌤️ Smart Weather App

A web-based weather application developed using **Java, Spring Boot, HTML, CSS, and JavaScript**. It allows users to search for a city and view its current weather information and a 7-day weather forecast.

## 📸 Application Output

![Smart Weather App Output](screenshots/weather-app-output.png)

*Note: Add your actual application screenshot at `screenshots/weather-app-output.png` to display it here.*

## 🚀 Features

- Search weather information using a city name.
- Automatic city suggestions while typing.
- Display current temperature.
- Display weather conditions.
- Show humidity and wind speed.
- Display a 7-day weather forecast.
- Show maximum and minimum temperatures.
- Dynamic weather background.
- Error handling for invalid city names.
- Responsive and user-friendly interface.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Java | Backend programming |
| Spring Boot | Backend application development |
| Spring REST API | Handle weather requests |
| HTML | Web page structure |
| CSS | Styling and layout |
| JavaScript | Frontend functionality |
| Open-Meteo API | Weather and city data |
| Maven | Project and dependency management |
| MySQL | Database support, if configured |

## 📂 Project Structure

```text
SmartWeatherApp/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/weather/SmartWeatherApp/
│       │       ├── SmartWeatherAppApplication.java
│       │       │
│       │       ├── controller/
│       │       │   └── WeatherController.java
│       │       │
│       │       ├── entity/
│       │       │   └── Weather.java
│       │       │
│       │       ├── repository/
│       │       │   └── WeatherRepository.java
│       │       │
│       │       └── service/
│       │           ├── WeatherService.java
│       │           └── OpenMeteoService.java
│       │
│       └── resources/
│           └── static/
│               └── frontend/
│                   ├── index.html
│                   ├── style.css
│                   └── scripts.js
│
├── screenshots/
│   └── weather-app-output.png
│
├── pom.xml
└── README.md
```

## ⚙️ How the Application Works

1. The user enters a city name in the search box.
2. The application displays automatic city suggestions.
3. The user selects or enters a city and clicks **Get Weather**.
4. JavaScript sends a request to the Spring Boot REST API.
5. The WeatherController receives the request.
6. OpenMeteoService retrieves the city's location using the Open-Meteo Geocoding API.
7. It retrieves current weather and forecast information.
8. Spring Boot sends the weather data to the frontend in JSON format.
9. JavaScript displays the weather information on the webpage.

## 🔗 API Information

**Backend API Endpoint**

```text
GET http://localhost:8081/api/weather?city=Hyderabad
```

**Weather Data Provider:** [Open-Meteo](https://open-meteo.com/)

The application uses:
- Geocoding API – to find city coordinates.
- Forecast API – to retrieve current weather and forecast data.

Open-Meteo provides weather data without requiring an API key for its free non-commercial service.

## 💻 Installation and Running

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project

Open the project in Eclipse or another Java IDE.

### 3. Run the Spring Boot application

Run:

```text
SmartWeatherAppApplication.java
```

Alternatively, use the terminal from the project root:

```bash
mvn spring-boot:run
```

### 4. Open the application

Visit this URL in your browser:

```text
http://localhost:8081/frontend/index.html
```

### 5. Search for a city

Enter a city name, such as Hyderabad, and click **Get Weather**.

## 🖼️ How to Add the Output Screenshot

1. Run your application.
2. Open the application in your browser.
3. Search for a city, such as Hyderabad.
4. Take a screenshot showing the weather results.
5. Create a folder named `screenshots` in your project root.
6. Save the image as `weather-app-output.png`.
7. Push the screenshot and README.md to GitHub.

## 🔮 Future Enhancements

- Add weather icons for different weather conditions.
- Add weather information for multiple cities.
- Add weather alerts and notifications.
- Improve mobile responsiveness.
- Add user login and registration.
- Store search history in the database.

## 👨‍💻 Project Information

**Project Name:** Smart Weather App  
**Project Type:** Java Full Stack Development  
**Backend:** Java and Spring Boot  
**Frontend:** HTML, CSS and JavaScript  
**Weather Data:** Open-Meteo API

## 📄 License

This project is developed for learning and educational purposes.
