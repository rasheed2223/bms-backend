#!/bin/bash
# Sample CURL scripts for BMS Backend

BASE_URL="http://localhost:3000"

echo "Health check:"
curl -s $BASE_URL/health | jq

echo "Posting sample battery data:"
curl -X POST $BASE_URL/api/battery/data -H "Content-Type: application/json" -d '{
  "battery_id": "1003",
  "current": 15.8,
  "voltage": 48.9,
  "temperature": 36.1,
  "time": "2024-08-19T10:05:00Z"
}' | jq

echo "Retrieving data for battery 1001:"
curl -s $BASE_URL/api/battery/1001 | jq

echo "Retrieving voltage for battery 1001 between two times:"
curl -s "$BASE_URL/api/battery/1001/voltage?start=2024-08-19T10:00:00Z&end=2024-08-19T10:02:00Z" | jq