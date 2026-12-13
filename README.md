# 🌦️ Smart Weather Forecast Application

A responsive web-based weather forecasting application developed using **Java, Spring Boot, MySQL, HTML, CSS and JavaScript**. Users can search for a city and view its weather information, including temperature, humidity and weather conditions.

## 📌 Project Overview

The Smart Weather Forecast Application provides real-time weather information through a simple and user-friendly interface.

The application integrates an external Weather API with a Spring Boot backend to retrieve and process weather information.

## ✨ Features

- Search weather details by city name.
- Display current temperature.
- Display humidity percentage.
- Show weather conditions.
- External Weather API integration.
- REST API communication.
- Responsive user interface.
- MySQL database connectivity.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Java | Backend programming |
| Spring Boot | Backend framework |
| Spring Data JPA | Database operations |
| MySQL | Database |
| HTML5 | Page structure |
| CSS3 | Styling |
| JavaScript | Frontend functionality |
| REST API | Weather data integration |
| Maven | Dependency management |
| Eclipse IDE | Development environment |
| Git & GitHub | Version control |

## 📸 Application Screenshots

### 1. Home Page

The home page allows users to enter a city name and search for weather information.

![Smart Weather Application Home Page](screenshots/home-page.png)

### 2. Weather Output

The result page displays weather information, including temperature, humidity and weather conditions.

![Smart Weather Application Weather Output](screenshots/weather-result.png)

**Screenshot folder structure:**

```text
screenshots/
├── home-page.png
└── weather-result.png
```

*Add your actual application screenshots using these filenames.*

## 🏗️ Project Structure

```text
weather-app/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/weather/weather_app/
│   │   │       ├── entity/
│   │   │       ├── repository/
│   │   │       ├── service/
│   │   │       ├── controller/
│   │   │       └── WeatherAppApplication.java
│   │   │
│   │   └── resources/
│   │       ├── static/
│   │       ├── templates/
│   │       └── application.properties
│   │
│   └── test/
│
├── screenshots/
├── pom.xml
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Java JDK 21
- Eclipse IDE
- MySQL Server
- Maven
- Web Browser

### Step 1: Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open Project

1. Open Eclipse IDE.
2. Select File → Import.
3. Choose Maven → Existing Maven Projects.
4. Select the project folder.
5. Click Finish.

### Step 3: Create MySQL Database

```sql
CREATE DATABASE weather_db;
```

### Step 4: Configure Database

Update `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/weather_db
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Replace the database credentials with your own.

### Step 5: Run Application

1. Open `WeatherAppApplication.java`.
2. Right-click the file.
3. Select Run As → Java Application.
4. Wait for Spring Boot to start.

Open the application using its configured local URL.

## 🔄 Application Workflow

1. User enters a city name.
2. Frontend sends a request to the backend.
3. Spring Boot processes the request.
4. Weather API retrieves weather information.
5. Backend processes the response.
6. Weather information is displayed on the frontend.

## 👨‍💻 My Role

**Role:** Team Member – Java Developer

- Worked on Java and Spring Boot backend development.
- Integrated external Weather API services.
- Worked with MySQL database connectivity.
- Developed frontend components using HTML, CSS and JavaScript.
- Worked on REST API communication.

## 🎯 Learning Outcomes

- Java application development.
- Spring Boot fundamentals.
- REST API integration.
- MySQL database connectivity.
- Frontend and backend integration.
- Maven project management.
- GitHub version control.

## 👨‍🎓 Author

**Java Full Stack Developer**

B.Tech – Electronics and Communication Engineering  
2026 Graduate

---

⭐ Thank you for visiting my project repository!
