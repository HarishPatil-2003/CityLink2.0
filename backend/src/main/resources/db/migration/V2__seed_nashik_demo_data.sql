-- Clearly labelled DEMO_SIMULATED Nashik transit dataset for Smart Nashik
INSERT INTO bus_stops (id, code, name, area, latitude, longitude, is_major_hub) VALUES
(1, 'NSK-CBS', 'Central Bus Stand (CBS)', 'CBS / Shalimar', 19.9975, 73.7898, TRUE),
(2, 'NSK-NRD', 'Nashik Road Railway Station', 'Nashik Road', 19.9482, 73.8414, TRUE),
(3, 'NSK-PNV', 'Panchavati Karanja', 'Panchavati', 20.0094, 73.7931, TRUE),
(4, 'NSK-SAT', 'Satpur MIDC', 'Satpur', 20.0022, 73.7290, TRUE),
(5, 'NSK-AMB', 'Ambad MIDC', 'Ambad', 19.9565, 73.7438, TRUE),
(6, 'NSK-CLG', 'College Road (BYK)', 'College Road', 20.0061, 73.7634, TRUE),
(7, 'NSK-GNG', 'Gangapur Road', 'Gangapur', 20.0145, 73.7510, FALSE),
(8, 'NSK-DWR', 'Dwarka Circle', 'Dwarka', 19.9921, 73.8022, TRUE),
(9, 'NSK-BTR', 'Bittco Point', 'Nashik Road', 19.9571, 73.8350, FALSE),
(10, 'NSK-IND', 'Indira Nagar', 'Indira Nagar', 19.9746, 73.7812, FALSE),
(11, 'NSK-CID', 'CIDCO Trimurti Chowk', 'CIDCO', 19.9690, 73.7540, TRUE),
(12, 'NSK-ADP', 'Adgaon Naka', 'Adgaon', 20.0298, 73.8291, FALSE),
(13, 'NSK-MUM', 'Mumbai Naka', 'Mumbai Naka', 19.9885, 73.7820, TRUE),
(14, 'NSK-TRM', 'Trimbakeshwar Stand', 'Trimbak Road', 19.9322, 73.5306, TRUE),
(15, 'NSK-KKW', 'KK Wagh College', 'Amrutdham', 20.0132, 73.8224, FALSE);

INSERT INTO bus_routes (id, route_number, name, source_stop_id, destination_stop_id, distance_km, estimated_duration_min, frequency_min, fare_inr, is_active, data_source) VALUES
(1, '101', 'CBS - Nashik Road Express', 1, 2, 10.5, 32, 10, 20, TRUE, 'DEMO_SIMULATED'),
(2, '104', 'Panchavati - Satpur MIDC', 3, 4, 9.2, 28, 15, 20, TRUE, 'DEMO_SIMULATED'),
(3, '112', 'CBS - CIDCO - Ambad MIDC', 1, 5, 11.4, 35, 12, 25, TRUE, 'DEMO_SIMULATED'),
(4, '202', 'College Road - Nashik Road', 6, 2, 13.0, 42, 20, 25, TRUE, 'DEMO_SIMULATED'),
(5, '205', 'Gangapur - Adgaon (KK Wagh)', 7, 12, 12.1, 38, 18, 25, TRUE, 'DEMO_SIMULATED'),
(6, '301', 'CBS - Trimbakeshwar Corridor', 1, 14, 28.5, 65, 25, 45, TRUE, 'DEMO_SIMULATED');

-- Route 101: CBS -> Mumbai Naka -> Dwarka -> Bittco -> Nashik Road
INSERT INTO route_stops (route_id, stop_id, stop_sequence, distance_from_start_km, eta_offset_min) VALUES
(1, 1, 1, 0.0, 0),
(1, 13, 2, 1.8, 6),
(1, 8, 3, 3.6, 12),
(1, 9, 4, 8.7, 26),
(1, 2, 5, 10.5, 32);

-- Route 104: Panchavati -> CBS -> College Road -> Satpur MIDC
INSERT INTO route_stops (route_id, stop_id, stop_sequence, distance_from_start_km, eta_offset_min) VALUES
(2, 3, 1, 0.0, 0),
(2, 1, 2, 2.0, 7),
(2, 6, 3, 5.2, 16),
(2, 4, 4, 9.2, 28);

-- Route 112: CBS -> Mumbai Naka -> Indira Nagar -> CIDCO -> Ambad MIDC
INSERT INTO route_stops (route_id, stop_id, stop_sequence, distance_from_start_km, eta_offset_min) VALUES
(3, 1, 1, 0.0, 0),
(3, 13, 2, 1.8, 6),
(3, 10, 3, 4.1, 14),
(3, 11, 4, 7.8, 24),
(3, 5, 5, 11.4, 35);

-- Route 202: College Road -> CBS -> Dwarka -> Bittco -> Nashik Road
INSERT INTO route_stops (route_id, stop_id, stop_sequence, distance_from_start_km, eta_offset_min) VALUES
(4, 6, 1, 0.0, 0),
(4, 1, 2, 3.1, 11),
(4, 8, 3, 5.2, 18),
(4, 9, 4, 11.0, 35),
(4, 2, 5, 13.0, 42);

-- Route 205: Gangapur -> College Road -> Panchavati -> KK Wagh -> Adgaon
INSERT INTO route_stops (route_id, stop_id, stop_sequence, distance_from_start_km, eta_offset_min) VALUES
(5, 7, 1, 0.0, 0),
(5, 6, 2, 2.3, 8),
(5, 3, 3, 6.2, 20),
(5, 15, 4, 9.8, 30),
(5, 12, 5, 12.1, 38);

-- Route 301: CBS -> Mumbai Naka -> Satpur -> Trimbakeshwar
INSERT INTO route_stops (route_id, stop_id, stop_sequence, distance_from_start_km, eta_offset_min) VALUES
(6, 1, 1, 0.0, 0),
(6, 13, 2, 1.8, 6),
(6, 4, 3, 7.6, 22),
(6, 14, 4, 28.5, 65);

-- Demo Buses
INSERT INTO buses (vehicle_number, route_id, current_stop_id, next_stop_id, latitude, longitude, heading_deg, speed_kmh, occupancy_percent, crowd_level, eta_next_stop_min, delay_minutes, status, is_gps_verified, data_source) VALUES
('MH-15-DEMO-1011', 1, 13, 8, 19.9901, 73.7920, 110, 28.5, 82, 'HIGH', 4, 6, 'DELAYED', FALSE, 'DEMO_SIMULATED'),
('MH-15-DEMO-1012', 1, 9, 2, 19.9525, 73.8385, 135, 34.0, 45, 'MEDIUM', 3, 0, 'ON_TIME', FALSE, 'DEMO_SIMULATED'),
('MH-15-DEMO-1041', 2, 1, 6, 20.0018, 73.7765, 290, 24.0, 64, 'MEDIUM', 5, 2, 'ON_TIME', FALSE, 'DEMO_SIMULATED'),
('MH-15-DEMO-1121', 3, 10, 11, 19.9718, 73.7680, 255, 30.0, 28, 'LOW', 6, 0, 'ON_TIME', FALSE, 'DEMO_SIMULATED'),
('MH-15-DEMO-2021', 4, 8, 9, 19.9740, 73.8190, 140, 22.0, 88, 'HIGH', 9, 8, 'DELAYED', FALSE, 'DEMO_SIMULATED'),
('MH-15-DEMO-2051', 5, 3, 15, 20.0112, 73.8080, 75, 31.0, 35, 'LOW', 5, 0, 'ON_TIME', FALSE, 'DEMO_SIMULATED'),
('MH-15-DEMO-3011', 6, 4, 14, 19.9670, 73.6300, 240, 42.0, 52, 'MEDIUM', 18, 0, 'ON_TIME', FALSE, 'DEMO_SIMULATED');

-- Demo Service Alerts
INSERT INTO service_alerts (route_id, title, message, severity, delay_minutes, is_active, data_source) VALUES
(1, 'Dwarka Circle Traffic Congestion (Demo)', 'Simulated 6 min delay near Dwarka Circle flyover approach toward Nashik Road.', 'WARNING', 6, TRUE, 'DEMO_SIMULATED'),
(4, 'College Road Peak Hour Load (Demo)', 'Simulated high passenger volume on Route 202; next bus expected in 9 min.', 'DISRUPTION', 8, TRUE, 'DEMO_SIMULATED'),
(NULL, 'Demo Data Notice', 'Live Nashik Citilinc GPS feed is not connected. Displaying clearly labelled simulated demo routes, occupancy, and ETAs.', 'INFO', 0, TRUE, 'DEMO_SIMULATED');
