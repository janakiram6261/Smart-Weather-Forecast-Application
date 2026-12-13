
package com.weather.SmartWeatherApp.service;

// Import statements
import java.util.List;

import org.springframework.stereotype.Service;

import com.weather.SmartWeatherApp.entity.Weather;
import com.weather.SmartWeatherApp.repository.WeatherRepository;

// Service annotation
@Service
public class WeatherService {

    private final WeatherRepository weatherRepository;

    // Constructor
    public WeatherService(WeatherRepository weatherRepository) {
        this.weatherRepository = weatherRepository;
    }

    // Save Weather
    public Weather saveWeather(Weather weather) {
        return weatherRepository.save(weather);
    }

    // Get All Weather Records
    public List<Weather> getAllWeather() {
        return weatherRepository.findAll();
    }

    // Get Weather By ID
    public Weather getWeatherById(Long id) {
        return weatherRepository.findById(id).orElse(null);
    }

    // Delete Weather By ID
    public void deleteWeather(Long id) {
        weatherRepository.deleteById(id);
    }

    // Update Weather
    public Weather updateWeather(Long id, Weather newWeather) {

        Weather existingWeather =
                weatherRepository.findById(id).orElse(null);

        if (existingWeather != null) {

            existingWeather.setCity(newWeather.getCity());

            existingWeather.setTemperature(
                    newWeather.getTemperature()
            );

            existingWeather.setCondition(
                    newWeather.getCondition()
            );

            return weatherRepository.save(existingWeather);
        }

        return null;
    }
}
