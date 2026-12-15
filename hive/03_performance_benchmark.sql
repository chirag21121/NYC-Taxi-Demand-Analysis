
-- NYC Taxi Demand Analysis
-- Performance Benchmarking

USE taxi_project;

-- 1. CSV query benchmark
SELECT
    COUNT(*) AS total_trips,
    ROUND(AVG(fare_amount), 2) AS average_fare
FROM taxi_trips;

-- 2. Parquet query benchmark
SELECT
    COUNT(*) AS total_trips,
    ROUND(AVG(fare_amount), 2) AS average_fare
FROM taxi_trips_parquet;

-- 3. ORC query benchmark
SELECT
    COUNT(*) AS total_trips,
    ROUND(AVG(fare_amount), 2) AS average_fare
FROM taxi_trips_orc;

-- 4. Sample dataset benchmark
SELECT
    COUNT(*) AS total_trips,
    ROUND(AVG(fare_amount), 2) AS average_fare
FROM taxi_trips_sample;
