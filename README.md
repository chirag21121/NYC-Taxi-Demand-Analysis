# NYC Taxi Demand Analysis Using Big Data Technologies

## Project Overview
This project analyses NYC Yellow Taxi trip data using Big Data technologies. It processes approximately 9.55 million records to identify travel demand patterns, popular routes, fare trends and operational insights.

## Technologies Used
- **Docker Desktop:** Containerised development environment.
- **Apache Hadoop HDFS:** Distributed data storage.
- **Java MapReduce:** Distributed data processing.
- **Apache Pig:** Data cleaning and transformation.
- **Apache Hive:** SQL-based data analysis.
- **PostgreSQL:** Hive Metastore database.
- **Python & Matplotlib:** Data visualisation.

## Dataset
- NYC Yellow Taxi trip data for January, February and March 2024.
- Taxi Zone Lookup dataset.
- Consolidated CSV dataset containing approximately 9.55 million records.

## Project Structure
```text
NYC-Taxi-Demand-Analysis/
├── docker/
├── hadoop-conf/
├── hive/
├── mapreduce/
├── screenshots/
└── visualizations/
```

## Implementation

### 1. Hadoop HDFS
- Created HDFS directories.
- Uploaded taxi datasets.
- Verified filesystem health using fsck.

### 2. Java MapReduce
- Trips per pickup hour.
- Average fare and tip percentage by pickup zone.

### 3. Apache Pig
- Removed invalid trips, zero-distance trips and negative fares.
- Excluded trips exceeding 100 miles.
- Calculated average speed by pickup hour.
- Cleaned records: 9,212,380.

### 4. Apache Hive
- Created external and managed tables.
- Implemented month partitioning.
- Created ORC and Parquet tables.
- Performed aggregations, joins and window-function analysis.

## Key Findings

| Metric | Result |
|---|---:|
| Total trips | 9,554,778 |
| Average fare | $18.33 |
| Average distance | 4.04 miles |
| Total revenue | $256,692,913.53 |
| Weekday peak hour | 6 PM |
| Weekend peak hour | 6 PM |

## Performance Benchmark: CSV vs Parquet

| Metric | CSV | Parquet |
|---|---:|---:|
| Records | 9,554,778 | 9,554,778 |
| Average fare | $18.33 | $18.33 |
| Query execution time | 7.549 sec | 1.281 sec |
| Storage size | 781.22 MB | 650.81 MB |

Parquet demonstrated approximately 5.89 times faster query execution in the observed benchmark.

## Visualisations
The `visualizations/` directory contains five project charts:
- Hourly taxi demand.
- Monthly trip volume.
- Top 10 routes.
- Monthly average fare.
- Monthly average distance.

## Frontend Dashboard

An interactive analytics dashboard built with React, Vite, Tailwind CSS and Recharts.

### Prerequisites
- Node.js 18 or later
- npm 9 or later

### Running Locally

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
cd frontend
npm run build
npm run preview
```

### Notes
- The dashboard uses static local data derived from actual Hive query results.
- No live Hive or HDFS connection is required.
- All five Python visualisation charts are embedded directly.
- The `overrides` field in `frontend/package.json` forces Rollup to use its pure-WASM build (`@rollup/wasm-node`) to avoid native `.node` binary restrictions on some Windows environments.

### Frontend Structure
```text
frontend/
├── public/               # Visualisation PNG images
├── src/
│   ├── components/       # StatCard, Card, Sidebar, SectionHeader
│   ├── data/             # projectData.js — all static chart data
│   ├── sections/         # One component per dashboard section
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Future Scope
- Machine learning-based taxi demand prediction.
- Real-time demand forecasting.
- Interactive analytics dashboards.
- Geospatial demand analysis.

## Academic Project
**Domain:** Big Data Analytics  
**Dataset:** NYC Yellow Taxi Trip Records (2024)

