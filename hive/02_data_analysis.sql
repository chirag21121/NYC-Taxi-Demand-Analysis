
-- NYC Taxi Demand Analysis
-- Analytical Queries

USE taxi_project;

-- 1. Overall taxi statistics
SELECT
    COUNT(*) AS total_trips,
    ROUND(AVG(fare_amount), 2) AS average_fare,
    ROUND(AVG(trip_distance), 2) AS average_distance,
    ROUND(SUM(total_amount), 2) AS total_revenue
FROM taxi_trips_managed;

-- 2. Monthly trip analysis
SELECT
    SUBSTR(pickup, 1, 7) AS trip_month,
    COUNT(*) AS total_trips,
    ROUND(AVG(fare_amount), 2) AS average_fare,
    ROUND(AVG(trip_distance), 2) AS average_distance
FROM taxi_trips_managed
GROUP BY SUBSTR(pickup, 1, 7)
ORDER BY trip_month;

-- 3. Weekday and weekend peak hours
WITH hourly_demand AS (
    SELECT
        CASE
            WHEN DAYOFWEEK(TO_DATE(pickup)) IN (1, 7)
            THEN 'Weekend'
            ELSE 'Weekday'
        END AS day_type,
        SUBSTR(pickup, 12, 2) AS pickup_hour,
        COUNT(*) AS total_trips
    FROM taxi_trips_managed
    WHERE pickup IS NOT NULL
    GROUP BY
        CASE
            WHEN DAYOFWEEK(TO_DATE(pickup)) IN (1, 7)
            THEN 'Weekend'
            ELSE 'Weekday'
        END,
        SUBSTR(pickup, 12, 2)
),
ranked AS (
    SELECT *,
        ROW_NUMBER() OVER (
            PARTITION BY day_type
            ORDER BY total_trips DESC
        ) AS rn
    FROM hourly_demand
)
SELECT day_type, pickup_hour, total_trips
FROM ranked
WHERE rn <= 5
ORDER BY day_type, total_trips DESC;

-- 4. Top 10 pickup and drop-off zone pairs
SELECT
    pickup_zone,
    dropoff_zone,
    COUNT(*) AS total_trips
FROM taxi_trips_managed
WHERE pickup_zone IS NOT NULL
  AND dropoff_zone IS NOT NULL
GROUP BY pickup_zone, dropoff_zone
ORDER BY total_trips DESC
LIMIT 10;

-- 5. Average fare by trip-distance category
SELECT
    CASE
        WHEN trip_distance <= 1 THEN '0-1 miles'
        WHEN trip_distance <= 3 THEN '1-3 miles'
        WHEN trip_distance <= 5 THEN '3-5 miles'
        WHEN trip_distance <= 10 THEN '5-10 miles'
        ELSE 'Above 10 miles'
    END AS distance_category,
    COUNT(*) AS total_trips,
    ROUND(AVG(fare_amount), 2) AS average_fare
FROM taxi_trips_managed
WHERE trip_distance > 0
GROUP BY
    CASE
        WHEN trip_distance <= 1 THEN '0-1 miles'
        WHEN trip_distance <= 3 THEN '1-3 miles'
        WHEN trip_distance <= 5 THEN '3-5 miles'
        WHEN trip_distance <= 10 THEN '5-10 miles'
        ELSE 'Above 10 miles'
    END
ORDER BY distance_category;

-- 6. Top 10 pickup zones by average tip percentage
SELECT
    pickup_zone,
    COUNT(*) AS total_trips,
    ROUND(
        AVG(
            CASE
                WHEN fare_amount > 0
                THEN (tip_amount / fare_amount) * 100
            END
        ), 2
    ) AS average_tip_percentage
FROM taxi_trips_managed
WHERE pickup_zone IS NOT NULL
GROUP BY pickup_zone
ORDER BY average_tip_percentage DESC
LIMIT 10;

-- 7. Seven-day moving trip total
WITH daily_trips AS (
    SELECT
        TO_DATE(pickup) AS trip_date,
        COUNT(*) AS total_trips
    FROM taxi_trips_managed
    WHERE pickup IS NOT NULL
    GROUP BY TO_DATE(pickup)
)
SELECT
    trip_date,
    total_trips,
    SUM(total_trips) OVER (
        ORDER BY trip_date
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS seven_day_moving_total
FROM daily_trips
ORDER BY trip_date;
