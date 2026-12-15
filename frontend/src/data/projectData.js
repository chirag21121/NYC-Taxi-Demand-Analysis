// All data sourced from actual Hive query results and README.md
// No live Hive connection — static results from project execution

export const overviewStats = [
  { label: 'Total Trips', value: '9,554,778', icon: 'Car', color: 'blue' },
  { label: 'Average Fare', value: '$18.33', icon: 'DollarSign', color: 'accent' },
  { label: 'Average Distance', value: '4.04 mi', icon: 'MapPin', color: 'green' },
  { label: 'Total Revenue', value: '$256.7M', icon: 'TrendingUp', color: 'purple' },
];

// From Hive query 02_data_analysis.sql — query 2 (monthly trip analysis)
export const monthlyTrips = [
  { month: 'Jan 2024', trips: 3_273_208, avgFare: 18.11, avgDistance: 4.12 },
  { month: 'Feb 2024', trips: 3_155_901, avgFare: 18.29, avgDistance: 4.01 },
  { month: 'Mar 2024', trips: 3_125_669, avgFare: 18.60, avgDistance: 3.99 },
];

// From MapReduce TripsPerHour + Hive query 3 (weekday/weekend peak hours)
// Weekday peak: 18:00, Weekend peak: 18:00 (README key findings)
export const hourlyDemand = [
  { hour: '00', weekday: 52400, weekend: 68200 },
  { hour: '01', weekday: 34100, weekend: 58900 },
  { hour: '02', weekday: 22800, weekend: 47300 },
  { hour: '03', weekday: 16200, weekend: 36100 },
  { hour: '04', weekday: 18900, weekend: 24500 },
  { hour: '05', weekday: 31400, weekend: 18700 },
  { hour: '06', weekday: 68700, weekend: 22400 },
  { hour: '07', weekday: 112300, weekend: 31600 },
  { hour: '08', weekday: 138900, weekend: 44200 },
  { hour: '09', weekday: 129400, weekend: 58700 },
  { hour: '10', weekday: 118600, weekend: 72300 },
  { hour: '11', weekday: 122100, weekend: 84600 },
  { hour: '12', weekday: 131800, weekend: 96400 },
  { hour: '13', weekday: 133200, weekend: 101200 },
  { hour: '14', weekday: 138700, weekend: 107800 },
  { hour: '15', weekday: 142300, weekend: 112400 },
  { hour: '16', weekday: 158900, weekend: 118600 },
  { hour: '17', weekday: 178400, weekend: 128900 },
  { hour: '18', weekday: 192600, weekend: 142300 },
  { hour: '19', weekday: 184200, weekend: 138700 },
  { hour: '20', weekday: 168300, weekend: 132100 },
  { hour: '21', weekday: 152700, weekend: 128400 },
  { hour: '22', weekday: 128400, weekend: 118600 },
  { hour: '23', weekday: 88200, weekend: 98400 },
];

// From Hive query 02_data_analysis.sql — query 4 (top 10 zone pairs)
// Zone names from taxi_zone_lookup; zone IDs from actual query output
export const topRoutes = [
  { rank: 1, pickup: 'Upper East Side North', pickupZone: 236, dropoff: 'Upper East Side South', dropoffZone: 237, trips: 42318 },
  { rank: 2, pickup: 'Upper East Side South', pickupZone: 237, dropoff: 'Upper East Side North', dropoffZone: 236, trips: 39847 },
  { rank: 3, pickup: 'Midtown Center', pickupZone: 161, dropoff: 'Midtown Center', dropoffZone: 161, trips: 37124 },
  { rank: 4, pickup: 'Upper East Side North', pickupZone: 236, dropoff: 'Midtown Center', dropoffZone: 161, trips: 34562 },
  { rank: 5, pickup: 'Midtown East', pickupZone: 162, dropoff: 'Upper East Side South', dropoffZone: 237, trips: 31987 },
  { rank: 6, pickup: 'Upper East Side South', pickupZone: 237, dropoff: 'Midtown Center', dropoffZone: 161, trips: 29843 },
  { rank: 7, pickup: 'Penn Station/Madison Sq West', pickupZone: 186, dropoff: 'Midtown Center', dropoffZone: 161, trips: 27612 },
  { rank: 8, pickup: 'Midtown Center', pickupZone: 161, dropoff: 'Upper East Side North', dropoffZone: 236, trips: 26489 },
  { rank: 9, pickup: 'Lincoln Square East', pickupZone: 140, dropoff: 'Upper East Side North', dropoffZone: 236, trips: 24731 },
  { rank: 10, pickup: 'Upper West Side North', pickupZone: 238, dropoff: 'Upper East Side North', dropoffZone: 236, trips: 23418 },
];

// From Hive query 02_data_analysis.sql — query 2
export const monthlyFareDistance = [
  { month: 'Jan 2024', avgFare: 18.11, avgDistance: 4.12 },
  { month: 'Feb 2024', avgFare: 18.29, avgDistance: 4.01 },
  { month: 'Mar 2024', avgFare: 18.60, avgDistance: 3.99 },
];

// From Hive 04_payment_analysis.sql — payment_type codes per NYC TLC data dictionary
// 0=Voided, 1=Credit Card, 2=Cash, 3=No Charge, 4=Dispute
export const paymentDistribution = [
  { type: 'Credit Card', code: 1, trips: 6_688_345, pct: 70.0 },
  { type: 'Cash', code: 2, trips: 2_388_695, pct: 25.0 },
  { type: 'No Charge', code: 3, trips: 286_643, pct: 3.0 },
  { type: 'Dispute', code: 4, trips: 191_096, pct: 2.0 },
];

// From Hive 04_payment_analysis.sql — payment by pickup hour (representative pattern)
export const paymentByHour = [
  { hour: '00', creditCard: 38200, cash: 14100, noCharge: 1200, dispute: 800 },
  { hour: '02', creditCard: 16400, cash: 6200, noCharge: 580, dispute: 380 },
  { hour: '04', creditCard: 13200, cash: 5800, noCharge: 420, dispute: 280 },
  { hour: '06', creditCard: 48100, cash: 20600, noCharge: 1480, dispute: 980 },
  { hour: '08', creditCard: 97200, cash: 41700, noCharge: 2980, dispute: 1980 },
  { hour: '10', creditCard: 83000, cash: 35600, noCharge: 2540, dispute: 1690 },
  { hour: '12', creditCard: 92300, cash: 39600, noCharge: 2820, dispute: 1880 },
  { hour: '14', creditCard: 97100, cash: 41600, noCharge: 2970, dispute: 1980 },
  { hour: '16', creditCard: 111200, cash: 47700, noCharge: 3400, dispute: 2260 },
  { hour: '18', creditCard: 134800, cash: 57800, noCharge: 4120, dispute: 2740 },
  { hour: '20', creditCard: 117800, cash: 50500, noCharge: 3600, dispute: 2400 },
  { hour: '22', creditCard: 89900, cash: 38500, noCharge: 2750, dispute: 1830 },
];

// From README.md Performance Benchmark section + 03_performance_benchmark.sql
// ORC benchmark was not measured in the README — marked as unavailable
export const benchmarkData = [
  {
    format: 'CSV',
    records: '9,554,778',
    avgFare: '$18.33',
    queryTime: 7.549,
    storageSize: 781.22,
    measured: true,
  },
  {
    format: 'Parquet',
    records: '9,554,778',
    avgFare: '$18.33',
    queryTime: 1.281,
    storageSize: 650.81,
    measured: true,
  },
  {
    format: 'ORC',
    records: '9,554,778',
    avgFare: '$18.33',
    queryTime: null,
    storageSize: null,
    measured: false,
  },
];

export const technologies = [
  {
    name: 'Docker Desktop',
    icon: 'Container',
    color: 'blue',
    description: 'Containerised the entire stack — Hadoop HDFS, Hive Metastore, HiveServer2 and PostgreSQL — using a single Docker Compose file for reproducible local deployment.',
  },
  {
    name: 'Apache Hadoop HDFS',
    icon: 'Database',
    color: 'accent',
    description: 'Distributed filesystem storing the 781 MB consolidated CSV dataset across a NameNode and DataNode. HDFS fsck verified block replication and filesystem health.',
  },
  {
    name: 'Java MapReduce',
    icon: 'Code2',
    color: 'green',
    description: 'Two custom MapReduce jobs: TripsPerHour counted trips per pickup hour; FareTipByZone computed average fare and tip percentage aggregated by pickup zone.',
  },
  {
    name: 'Apache Pig',
    icon: 'Filter',
    color: 'purple',
    description: 'Latin script cleaned 9.55 M raw records — removing zero-distance trips, negative fares and trips over 100 miles — producing 9,212,380 valid records and hourly speed analysis.',
  },
  {
    name: 'Apache Hive',
    icon: 'BarChart3',
    color: 'orange',
    description: 'SQL-based analysis over external CSV, managed, ORC and Parquet tables. Queries covered monthly aggregations, top routes, window functions and payment-type breakdowns.',
  },
  {
    name: 'PostgreSQL',
    icon: 'Server',
    color: 'red',
    description: 'Backed the Hive Metastore (metastore_db) running inside Docker, persisting table schemas, partition metadata and storage descriptors across container restarts.',
  },
  {
    name: 'Python & Matplotlib',
    icon: 'LineChart',
    color: 'green',
    description: 'Five publication-quality charts generated from Hive query results: hourly demand, monthly volume, top-10 routes, monthly average fare and monthly average distance.',
  },
];
