# smart-ev-charging-station
# ⚡ Smart EV Charging Station Finder and Slot Booking System

A Smart EV Charging Station Finder is a Java Full Stack web application that helps electric vehicle (EV) users locate nearby charging stations, check charger availability, book charging slots, and manage charging transactions.

The system also provides an availability prediction feature to help users identify charging stations with available slots and plan their charging sessions efficiently.

## 🚀 Project Overview

The main objective of this project is to simplify the EV charging process by providing a centralized platform where users can search for charging stations, view charger details, book time slots, and track their charging history.

The application provides separate dashboards for Users and Administrators to manage charging activities efficiently.

## 🎯 Objectives

- Find nearby EV charging stations.
- View charging station details and charger types.
- Check real-time or system-recorded charger availability.
- Book available charging time slots.
- Manage user registration and login.
- Track charging sessions and transactions.
- Predict charging slot availability using historical data.
- Provide an administrator dashboard for managing the system.

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- React.js (JSX)

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs
- Maven

### Database
- MySQL
- MySQL Workbench

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## ✨ Key Features

### 👤 User Module
- User Registration and Login
- Search EV Charging Stations
- View Featured Charging Stations
- Check Charger Availability
- Book Charging Slots
- View Charging Sessions
- View Transaction History
- Track Payment Status

### 🛠️ Admin Module
- Admin Dashboard
- Manage Users
- Manage Charging Stations
- Manage Chargers
- Manage Time Slots
- Manage Transactions
- Monitor Charging Sessions
- View Charging Analytics
- Manage Availability Data

### 📊 Dashboard Analytics
- Total Users
- Total Charging Sessions
- Total Transactions
- Available Chargers
- Monthly Charging Data
- Daily Availability Data
- Recent Transactions
- Featured Charging Stations

### 🔮 Availability Prediction
- Analyze historical charging data.
- Monitor daily charging availability.
- Analyze monthly charging sessions.
- Estimate charging slot availability based on historical patterns.

## 🗄️ Database Structure

The application uses MySQL to store and manage project information.

| Table | Description |
|---|---|
| Users | Stores user ID, name, email, password, joined date and status |
| Stations | Stores charging station details |
| Chargers | Stores charger ID, type, speed and status |
| TimeSlots | Stores charging time and booking status |
| Sessions | Stores charging session information |
| Transactions | Stores transaction ID, user, station, amount, date and payment status |
| ChargingData | Stores monthly charging session statistics |
| AvailabilityData | Stores daily charging availability information |

## 📁 Project Structure

```text
Smart-EV-Charging-Station/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/example/evcharging/
│   │       │       ├── controller/
│   │       │       ├── service/
│   │       │       ├── repository/
│   │       │       ├── entity/
│   │       │       └── config/
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
│
├── database/
│   └── schema.sql
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd Smart-EV-Charging-Station
```

### 2. Frontend Setup

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### 3. Backend Setup

Navigate to the backend folder.

Configure your MySQL database credentials in `application.properties`.

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ev_charging
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 4. Database Setup

1. Open MySQL Workbench.
2. Create the database:

```sql
CREATE DATABASE ev_charging;
```

3. Configure the database credentials in Spring Boot.
4. Start the backend application.

## 🔄 Application Workflow

1. User registers or logs into the application.
2. User searches for available EV charging stations.
3. User views station and charger details.
4. User selects an available time slot.
5. User books the charging slot.
6. The system records the booking and transaction.
7. User can view charging sessions and transaction history.
8. Admin monitors users, chargers, bookings and transactions.
9. Availability prediction analyzes historical charging data.

## 🔐 Security

- User authentication.
- Admin access management.
- Secure password storage.
- Backend API validation.
- Database access management.

*Implement and configure these security measures in the application before claiming them as production-ready.*

## 📈 Future Enhancements

- Google Maps integration for nearby charging stations.
- Online payment gateway integration.
- AI/ML-based charging availability prediction.
- Live charger availability updates.
- Email and SMS notifications.
- Mobile application integration.
- EV charging station navigation.

## 🎓 Project Information

**Project Name:** Smart EV Charging Station Finder and Slot Booking System with Availability Prediction

**Project Type:** Java Full Stack Web Application

**Domain:** Electric Vehicle (EV) Charging Management

**Frontend:** React.js (JSX)

**Backend:** Java Spring Boot

**Database:** MySQL

## 👨‍💻 Author

**Karnati Sudheer**

Java Full Stack Developer | React.js | Java | Spring Boot | MySQL | Data Structures and Algorithms

## ⭐ Support

If you find this project useful, consider giving the repository a star on GitHub!

---

**Built to make EV charging smarter, easier and more accessible!** ⚡
