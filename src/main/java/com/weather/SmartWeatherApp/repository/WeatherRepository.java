
package com.weather.SmartWeatherApp.repository;

// Import statements
import org.springframework.data.jpa.repository.JpaRepository;
import com.weather.SmartWeatherApp.entity.Weather;

// Repository interface
public interface WeatherRepository extends JpaRepository<Weather, Long> {

}
