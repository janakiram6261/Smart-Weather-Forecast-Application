
package com.weather.SmartWeatherApp.controller;

// ==========================================
// 1. IMPORTS
// ==========================================

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.weather.SmartWeatherApp.service.OpenMeteoService;


// ==========================================
// 2. REST CONTROLLER
// ==========================================

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    // ======================================
    // 3. SERVICE OBJECT
    // ======================================

    private final OpenMeteoService openMeteoService;


    // ======================================
    // 4. CONSTRUCTOR INJECTION
    // ======================================

    public WeatherController(OpenMeteoService openMeteoService) {

        this.openMeteoService = openMeteoService;

    }


    // ======================================
    // 5. GET WEATHER API
    // ======================================

    @GetMapping
    public Map<String, Object> getWeather(
            @RequestParam String city) {

        // Validate city name

        if (city == null || city.trim().isEmpty()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please enter a city name"
            );

        }

        // Call service class

        return openMeteoService.getWeather(city.trim());

    }

}
