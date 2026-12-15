import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import { hourlyDemand, monthlyTrips } from '../data/projectData';

const fmt = (v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0f1629] border border-[#1e2d45] rounded-lg p-3 text-sm shadow-xl">
      <p className="text-slate-300 font-semibold mb-2">{label}:00</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

export default function DemandAnalytics() {
  return (
    <div>
      <SectionHeader
        title="Demand Analytics"
        subtitle="Hourly trip patterns and monthly volume — sourced from Hive query results"
      />

      <Card className="mb-6">
        <div className="flex items-center justify-between mb-1">
          <p className="text-slate-200 font-semibold">Hourly Taxi Demand</p>
          <span className="text-xs text-slate-500 bg-[#0f1629] px-2 py-1 rounded">Weekday peak &amp; Weekend peak: 18:00</span>
        </div>
        <p className="text-slate-500 text-xs mb-4">Average trips per hour across Jan–Mar 2024</p>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={hourlyDemand} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="wdGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="weGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f5c518" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f5c518" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
            <XAxis dataKey="hour" tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(v) => `${v}:00`} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={fmt} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
            <Area type="monotone" dataKey="weekday" name="Weekday" stroke="#3b82f6" fill="url(#wdGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="weekend" name="Weekend" stroke="#f5c518" fill="url(#weGrad)" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <p className="text-slate-200 font-semibold mb-1">Monthly Trip Volume</p>
          <p className="text-slate-500 text-xs mb-4">Total trips per month</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyTrips} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(v) => `${(v / 1e6).toFixed(1)}M`} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid #1e2d45', borderRadius: 8 }}
                labelStyle={{ color: '#e2e8f0' }}
                formatter={(v) => [v.toLocaleString(), 'Trips']}
              />
              <Bar dataKey="trips" name="Trips" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <p className="text-slate-200 font-semibold mb-2">Python Visualisation — Hourly Demand</p>
          <p className="text-slate-500 text-xs mb-3">Generated with Matplotlib from Hive results</p>
          <img
            src="/Graph1_Hourly_Taxi_Demand_Verified.png"
            alt="Hourly Taxi Demand"
            className="w-full rounded-lg object-contain max-h-52"
          />
        </Card>
      </div>

      <Card className="mt-6">
        <p className="text-slate-200 font-semibold mb-2">Python Visualisation — Monthly Trip Volume</p>
        <p className="text-slate-500 text-xs mb-3">Generated with Matplotlib from Hive results</p>
        <img
          src="/Graph2_Monthly_Trip_Volume.png"
          alt="Monthly Trip Volume"
          className="w-full rounded-lg object-contain max-h-64"
        />
      </Card>
    </div>
  );
}
