CREATE TABLE IF NOT EXISTS battery_data (
  id bigserial PRIMARY KEY,
  battery_id text NOT NULL,
  current numeric(8,3) NOT NULL,
  voltage numeric(8,3) NOT NULL,
  temperature numeric(6,3) NOT NULL,
  time timestamptz NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_battery_time ON battery_data (battery_id, time DESC);
CREATE INDEX IF NOT EXISTS idx_temperature ON battery_data (temperature);
CREATE INDEX IF NOT EXISTS idx_voltage ON battery_data (voltage);