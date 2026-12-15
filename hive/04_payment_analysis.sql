
-- NYC Taxi Demand Analysis
-- Payment Type Analysis

USE taxi_project;

-- 1. Overall distribution of payment types
SELECT
    payment_type,
    COUNT(*) AS total_trips
FROM taxi_trips_full_parquet
GROUP BY payment_type
ORDER BY payment_type;

-- 2. Payment type distribution by pickup hour
SELECT
    HOUR(tpep_pickup_datetime) AS pickup_hour,

    SUM(CASE WHEN payment_type = 0 THEN 1 ELSE 0 END) AS type_0,
    SUM(CASE WHEN payment_type = 1 THEN 1 ELSE 0 END) AS type_1,
    SUM(CASE WHEN payment_type = 2 THEN 1 ELSE 0 END) AS type_2,
    SUM(CASE WHEN payment_type = 3 THEN 1 ELSE 0 END) AS type_3,
    SUM(CASE WHEN payment_type = 4 THEN 1 ELSE 0 END) AS type_4,

    COUNT(*) AS total_trips

FROM taxi_trips_full_parquet
WHERE tpep_pickup_datetime IS NOT NULL
GROUP BY HOUR(tpep_pickup_datetime)
ORDER BY pickup_hour;
