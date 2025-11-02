# BMS Backend - GitHub-ready scaffold

This repository contains a starter backend for a Battery Management System (BMS).
It uses Node.js + Express and PostgreSQL.

## Quick start (Docker)

1. Copy `.env.example` to `.env` and adjust values if needed.
2. Run:
   ```bash
   docker-compose up --build
   ```
3. App will be available at `http://localhost:3000`.
   - Health: `GET /health`
   - POST data: `POST /api/battery/data`
   - GET all data: `GET /api/battery/:id`
   - GET field: `GET /api/battery/:id/:field?start=&end=`

## Notes
- Database init script `init_db.sql` will create table and indexes on container startup.
- Authentication is optional and controlled by `ENABLE_AUTH` env var. Default in `.env.example` is `false`.
- For production, store secrets (DB credentials, JWT_SECRET) in a secure secrets manager.

---

## 🧪 Testing the BMS Backend

### 1. Load Sample Data into PostgreSQL
After the containers are up:
```bash
docker exec -i bms-db psql -U postgres -d bms < sample_data.sql
```
This command inserts test records for two batteries (`1001`, `1002`).

---

### 2. Test with cURL (CLI)
A ready-to-run shell script is included.

Run:
```bash
chmod +x curl_samples.sh
./curl_samples.sh
```
This script will:
- Check API health  
- Insert new sample battery data (`1003`)  
- Retrieve all data for battery `1001`  
- Retrieve voltage data for a given time range  

---

### 3. Test with Postman (GUI)
A Postman collection is provided:  
**`BMS_Backend.postman_collection.json`**

#### Steps:
1. Open Postman → **Import** → select this JSON file  
2. Set the variable:
   ```
   base_url = http://localhost:3000
   ```
3. Use the requests:
   - **Health Check**
   - **Post Battery Data**
   - **Get Battery Data**
   - **Get Field Data (Voltage Range)**

---

### 4. Expected Example Output

#### `GET /api/battery/1001`
```json
[
  {
    "battery_id": "1001",
    "current": 15.2,
    "voltage": 48.7,
    "temperature": 35.5,
    "time": "2024-08-19T10:00:00Z"
  },
  ...
]
```

#### `GET /api/battery/1001/voltage?start=2024-08-19T10:00:00Z&end=2024-08-19T10:02:00Z`
```json
[
  {"time": "2024-08-19T10:00:00Z", "voltage": 48.7},
  {"time": "2024-08-19T10:01:00Z", "voltage": 48.5},
  {"time": "2024-08-19T10:02:00Z", "voltage": 48.6}
]
```
