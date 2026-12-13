
package com.weather.SmartWeatherApp.service;

// Import statements
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.server.ResponseStatusException;

// Service annotation
@Service
public class OpenMeteoService {

    // Create RestClient
    private final RestClient restClient = RestClient.create();

    // Get Weather Details
    public Map<String, Object> getWeather(String city) {

        // Step 1: Find city coordinates
        Map<?, ?> locationResponse = restClient.get()
                .uri(
                        "https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1&language=en",
                        city
                )
                .retrieve()
                .body(Map.class);

        // Step 2: Check city response
        if (locationResponse == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "City not found"
            );
        }

        List<?> results = (List<?>) locationResponse.get("results");

        if (results == null || results.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "City not found"
            );
        }

        // Step 3: Get city details
        Map<?, ?> location = (Map<?, ?>) results.get(0);

        double latitude =
                ((Number) location.get("latitude")).doubleValue();

        double longitude =
                ((Number) location.get("longitude")).doubleValue();

        // Step 4: Get current weather and forecast
        Map<?, ?> weatherResponse = restClient.get()
                .uri(
                        "https://api.open-meteo.com/v1/forecast"
                                + "?latitude={latitude}"
                                + "&longitude={longitude}"
                                + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m"
                                + "&daily=weather_code,temperature_2m_max,temperature_2m_min"
                                + "&hourly=temperature_2m,precipitation_probability,weather_code"
                                + "&timezone=auto",
                        latitude,
                        longitude
                )
                .retrieve()
                .body(Map.class);

        // Step 5: Check weather response
        if (weatherResponse == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Weather service unavailable"
            );
        }

        // Step 6: Prepare final response
        Map<String, Object> result = new LinkedHashMap<>();

        result.put("city", location.get("name"));
        result.put("country", location.get("country"));
        result.put("current", weatherResponse.get("current"));
        result.put("daily", weatherResponse.get("daily"));
        result.put("hourly", weatherResponse.get("hourly"));
        result.put("timezone", weatherResponse.get("timezone"));

        // Step 7: Return weather details
        return result;
    }
}
