# Smart Weather Forecast Application

## About the Project
A web-based weather forecasting application that provides real-time weather information based on a user's city search.

## Technologies Used
- Java
- Spring Boot
- HTML
- CSS
- JavaScript
- REST API
- Open-Meteo API
- Maven

## Features
- Search weather by city name
- Display current temperature and weather conditions
- Show feels-like temperature, humidity, and wind speed
- Display weather icons
- Dynamic background based on weather conditions
- 7-day weather forecast

## How It Works
1. User enters a city name.
2. Spring Boot receives the request.
3. The application retrieves the city's coordinates using the Open-Meteo Geocoding API.
4. It fetches weather information using the Open-Meteo Forecast API.
5. JavaScript displays the weather details on the webpage.

## Run the Project
Run the Spring Boot application and open:

`http://localhost:8081/frontend/index.html`
