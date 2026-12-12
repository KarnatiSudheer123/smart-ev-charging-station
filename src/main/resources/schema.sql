CREATE DATABASE IF NOT EXISTS ev_charging_db;

USE ev_charging_db;

CREATE TABLE IF NOT EXISTS roles (
    name VARCHAR(30) PRIMARY KEY
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(180) NOT NULL UNIQUE,
    mobile_number VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_users_email (email)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS user_roles (
    user_id BIGINT NOT NULL,
    role_name VARCHAR(30) NOT NULL,
    PRIMARY KEY (user_id, role_name),
    CONSTRAINT fk_user_roles_user FOREIGN KEY (user_id) REFERENCES users(id),
    CONSTRAINT fk_user_roles_role FOREIGN KEY (role_name) REFERENCES roles(name)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS stations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(180) NOT NULL,
    address VARCHAR(255) NOT NULL,
    latitude DECIMAL(10,7) NOT NULL,
    longitude DECIMAL(10,7) NOT NULL,
    price_per_kwh DECIMAL(10,4) NOT NULL,
    operating_hours VARCHAR(100),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    INDEX idx_stations_location (latitude, longitude)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS chargers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    station_id BIGINT NOT NULL,
    charger_code VARCHAR(30) NOT NULL,
    connector_type VARCHAR(30) NOT NULL,
    power_kw DECIMAL(8,2) NOT NULL,
    status VARCHAR(30) NOT NULL,
    CONSTRAINT fk_chargers_station FOREIGN KEY (station_id) REFERENCES stations(id),
    UNIQUE KEY uk_station_charger (station_id, charger_code),
    INDEX idx_chargers_status (status)
) ENGINE=InnoDB;

INSERT IGNORE INTO roles (name) VALUES ('USER'), ('ADMIN');

CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    booking_reference VARCHAR(40) NOT NULL UNIQUE,
    user_id BIGINT NOT NULL,
    charger_id BIGINT NOT NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    estimated_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL,
    vehicle_name VARCHAR(120),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_booking_overlap (charger_id, start_time, end_time, status),
    CONSTRAINT fk_booking_user FOREIGN KEY (user_id) REFERENCES users(id),
    CONSTRAINT fk_booking_charger FOREIGN KEY (charger_id) REFERENCES chargers(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS payments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    booking_id BIGINT NOT NULL UNIQUE,
    transaction_id VARCHAR(40) NOT NULL UNIQUE,
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL,
    payment_method VARCHAR(30) NOT NULL,
    payment_date DATETIME NOT NULL,
    CONSTRAINT fk_payment_booking FOREIGN KEY (booking_id) REFERENCES bookings(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS prediction_results (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    station_id BIGINT NOT NULL,
    target_time DATETIME NOT NULL,
    predicted_occupancy_percent INT NOT NULL,
    expected_available_chargers INT NOT NULL,
    recommendation VARCHAR(255) NOT NULL,
    INDEX idx_prediction_station_time (station_id, target_time),
    CONSTRAINT fk_prediction_station FOREIGN KEY (station_id) REFERENCES stations(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS availability_history (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    station_id BIGINT NOT NULL,
    sampled_at DATETIME NOT NULL,
    available_chargers INT NOT NULL,
    occupied_chargers INT NOT NULL,
    INDEX idx_availability_station_time (station_id, sampled_at),
    CONSTRAINT fk_availability_station FOREIGN KEY (station_id) REFERENCES stations(id)
) ENGINE=InnoDB;
