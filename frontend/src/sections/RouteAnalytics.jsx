import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import { topRoutes } from '../data/projectData';

const chartData = topRoutes.map((r) => ({
  route: `#${r.rank}`,
  trips: r.trips,
  label: `${r.pickup} → ${r.dropoff}`,
}));

export default function RouteAnalytics() {
  return (
    <div>
      <SectionHeader
        title="Route Analytics"
        subtitle="Top 10 pickup–dropoff zone pairs by trip count — from Hive query on taxi_trips_managed"
      />

      <Card className="mb-6">
        <p className="text-slate-200 font-semibold mb-1">Top 10 Routes by Trip Volume</p>
        <p className="text-slate-500 text-xs mb-4">Hover bars for full route details</p>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" horizontal={false} />
            <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <YAxis type="category" dataKey="route" tick={{ fill: '#94a3b8', fontSize: 12 }} width={30} />
            <Tooltip
              contentStyle={{ background: '#0f1629', border: '1px solid #1e2d45', borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
              formatter={(v, _n, props) => [v.toLocaleString() + ' trips', props.payload.label]}
            />
            <Bar dataKey="trips" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="mb-6">
        <p className="text-slate-200 font-semibold mb-4">Route Details</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1e2d45]">
                <th className="text-left text-slate-400 font-medium pb-3 pr-4">#</th>
                <th className="text-left text-slate-400 font-medium pb-3 pr-4">Pickup Zone</th>
                <th className="text-left text-slate-400 font-medium pb-3 pr-4">Dropoff Zone</th>
                <th className="text-right text-slate-400 font-medium pb-3">Trips</th>
              </tr>
            </thead>
            <tbody>
              {topRoutes.map((r) => (
                <tr key={r.rank} className="border-b border-[#1e2d45]/50 hover:bg-[#1a2235] transition-colors">
                  <td className="py-3 pr-4 text-slate-500">{r.rank}</td>
                  <td className="py-3 pr-4">
                    <span className="text-slate-200">{r.pickup}</span>
                    <span className="text-slate-500 text-xs ml-2">Zone {r.pickupZone}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-slate-200">{r.dropoff}</span>
                    <span className="text-slate-500 text-xs ml-2">Zone {r.dropoffZone}</span>
                  </td>
                  <td className="py-3 text-right text-purple-400 font-semibold">{r.trips.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <p className="text-slate-200 font-semibold mb-2">Python Visualisation — Top 10 Routes</p>
        <p className="text-slate-500 text-xs mb-3">Generated with Matplotlib from Hive results</p>
        <img src="/Graph3_Top10_Routes.png" alt="Top 10 Routes" className="w-full rounded-lg object-contain max-h-72" />
      </Card>
    </div>
  );
}
