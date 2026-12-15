
-- NYC Taxi Demand Analysis
-- Hive Table Creation

CREATE DATABASE IF NOT EXISTS taxi_project;

USE taxi_project;

-- 1. External table for CSV taxi data
CREATE EXTERNAL TABLE IF NOT EXISTS taxi_trips (
    pickup STRING,
    dropoff STRING,
    passenger_count INT,
    trip_distance DOUBLE,
    pickup_zone INT,
    dropoff_zone INT,
    fare_amount DOUBLE,
    tip_amount DOUBLE,
    total_amount DOUBLE
)
ROW FORMAT DELIMITED
FIELDS TERMINATED BY ','
STORED AS TEXTFILE
LOCATION 'hdfs://namenode:8020/taxi/csv'
TBLPROPERTIES ("skip.header.line.count"="1");

-- 2. Managed table
CREATE TABLE IF NOT EXISTS taxi_trips_managed
AS SELECT * FROM taxi_trips;

-- 3. Month-partitioned Parquet table
CREATE TABLE IF NOT EXISTS taxi_trips_partitioned (
    pickup STRING,
    dropoff STRING,
    passenger_count INT,
    trip_distance DOUBLE,
    pickup_zone INT,
    dropoff_zone INT,
    fare_amount DOUBLE,
    tip_amount DOUBLE,
    total_amount DOUBLE
)
PARTITIONED BY (trip_month STRING)
STORED AS PARQUET;

-- 4. ORC table
CREATE TABLE IF NOT EXISTS taxi_trips_orc
STORED AS ORC
AS SELECT * FROM taxi_trips_managed;

-- 5. Parquet table
CREATE TABLE IF NOT EXISTS taxi_trips_parquet
STORED AS PARQUET
AS SELECT * FROM taxi_trips_managed;

-- 6. Taxi Zone Lookup
CREATE EXTERNAL TABLE IF NOT EXISTS taxi_zone_lookup (
    LocationID INT,
    Borough STRING,
    Zone STRING,
    service_zone STRING
)
ROW FORMAT SERDE
'org.apache.hadoop.hive.serde2.OpenCSVSerde'
WITH SERDEPROPERTIES (
    "separatorChar"=",",
    "quoteChar"="\""
)
STORED AS TEXTFILE
LOCATION 'hdfs://namenode:8020/taxi/lookup'
TBLPROPERTIES ("skip.header.line.count"="1");
