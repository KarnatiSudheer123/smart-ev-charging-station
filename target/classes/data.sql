USE ev_charging_db;

INSERT IGNORE INTO stations (id, name, address, latitude, longitude, price_per_kwh, operating_hours, active) VALUES
(1, 'GreenPort Hub', '210 Greenway Avenue, Downtown', 37.7749000, -122.4194000, 0.4200, '24/7', TRUE),
(2, 'MetroCharge Central', '48 Market Street, Financial District', 37.7896000, -122.4001000, 0.3800, '24/7', TRUE),
(3, 'EcoPark Station', '8 Riverside Drive, Mission Bay', 37.7716000, -122.3897000, 0.3500, '06:00-23:00', TRUE);

INSERT IGNORE INTO chargers (id, station_id, charger_code, connector_type, power_kw, status) VALUES
(1, 1, 'A1', 'CCS', 150.00, 'AVAILABLE'),
(2, 1, 'A2', 'CCS', 150.00, 'RESERVED'),
(3, 1, 'A3', 'CHAdeMO', 100.00, 'AVAILABLE'),
(4, 2, 'B1', 'CCS', 120.00, 'AVAILABLE'),
(5, 2, 'B2', 'Type 2', 22.00, 'AVAILABLE'),
(6, 3, 'C1', 'CCS', 50.00, 'AVAILABLE'),
(7, 3, 'C2', 'Type 2', 22.00, 'AVAILABLE');
