
-- P7: NYC Taxi Demand Analysis using Apache Pig


taxi = LOAD '/taxi/csv/taxi_trips.csv'
USING PigStorage(',')
AS (
    pickup:chararray,
    dropoff:chararray,
    passengers:chararray,
    distance:chararray,
    pickup_zone:chararray,
    dropoff_zone:chararray,
    fare:chararray,
    tip:chararray,
    total:chararray
);


-- Remove header
no_header = FILTER taxi BY pickup != 'tpep_pickup_datetime';

-- Convert numeric fields and timestamps
converted = FOREACH no_header GENERATE
    pickup,
    dropoff,
    (double)distance AS trip_distance,
    (double)fare AS fare_amount,
    pickup_zone,
    SUBSTRING(pickup,0,19) AS pickup_time,
    SUBSTRING(dropoff,0,19) AS dropoff_time;

-- Remove invalid and unwanted records
cleaned = FILTER converted BY
    trip_distance > 0 AND
    trip_distance <= 100 AND
    fare_amount >= 0 AND
    pickup_time IS NOT NULL AND
    dropoff_time IS NOT NULL;

-- Calculate trip duration in seconds
timed = FOREACH cleaned GENERATE
    trip_distance,
    fare_amount,
    pickup_zone,
    ToUnixTime(ToDate(pickup_time,'yyyy-MM-dd HH:mm:ss')) AS pickup_epoch,
    ToUnixTime(ToDate(dropoff_time,'yyyy-MM-dd HH:mm:ss')) AS dropoff_epoch,
    GetHour(ToDate(pickup_time,'yyyy-MM-dd HH:mm:ss')) AS pickup_hour;

-- Remove invalid durations
valid_trips = FILTER timed BY
    dropoff_epoch > pickup_epoch;

-- Calculate average speed in miles per hour
speed_data = FOREACH valid_trips GENERATE
    pickup_hour,
    trip_distance * 3600.0 /
    (dropoff_epoch - pickup_epoch) AS speed_mph;

-- Group trips by pickup hour
hour_groups = GROUP speed_data BY pickup_hour;

-- Calculate average speed for each hour
hourly_speed = FOREACH hour_groups GENERATE
    group AS pickup_hour,
    AVG(speed_data.speed_mph) AS average_speed_mph;

-- Save cleaned data
STORE valid_trips INTO '/taxi/pig/cleaned_trips'
USING PigStorage(',');

-- Save hourly speed analysis
STORE hourly_speed INTO '/taxi/pig/average_speed_by_hour'
USING PigStorage(',');
