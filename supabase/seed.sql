-- Seed Data

-- Sensors
insert into sensors (name, location, type, status, battery_level, is_active) values
('Front Door Sensor', 'Front Door', 'door', 'online', 98, true),
('Back Door Sensor', 'Kitchen', 'door', 'online', 85, true),
('Living Room Motion', 'Living Room', 'motion', 'online', 92, true),
('Basement Window', 'Basement', 'window', 'offline', 0, true),
('Garage Motion', 'Garage', 'motion', 'online', 45, true);

-- Cameras
insert into cameras (name, location, status, is_recording) values
('Driveway Cam', 'Driveway', 'online', true),
('Front Door', 'Entrance', 'online', true),
('Backyard', 'Garden', 'online', false),
('Living Room', 'Interior', 'online', false),
('Garage Interior', 'Garage', 'offline', false);

-- Alerts
insert into alerts (type, message, location, severity, status, created_at) values
('intrusion', 'Motion detected in Garage while armed', 'Garage', 'critical', 'new', now() - interval '2 hours'),
('system', 'Sensor Bridge disconnected', 'System', 'warning', 'acknowledged', now() - interval '5 hours'),
('fire', 'Smoke detected in Kitchen', 'Kitchen', 'critical', 'resolved', now() - interval '2 days');

-- Scenes
insert into scenes (name, description, trigger_type, trigger_value, is_active) values
('Goodnight', 'Lock doors, arm system, turn off lights', 'manual', '11:00 PM', true),
('Good Morning', 'Disarm system, turn on lights, adjust thermostat', 'schedule', '6:30 AM', true),
('Welcome Home', 'Disarm, unlock front door, lights on', 'geofence', 'Arrive', true);

-- Emergency Contacts
insert into emergency_contacts (name, number, type, is_custom) values
('Local Police', '112', 'police', false),
('Fire Department', '112', 'fire', false),
('Medical Emergency', '112', 'medical', false),
('SecureGuard Monitoring', '+250 788 123 456', 'security', true);

-- Note: Users/Profiles usually need to be created via Auth first, so we might skip seeding them directly or insert strict UUIDs if we knew them. 
-- For now, we assume the user will sign up and we will see them.
