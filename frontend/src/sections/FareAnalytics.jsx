import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import { monthlyFareDistance } from '../data/projectData';

export default function FareAnalytics() {
  return (
    <div>
      <SectionHeader
        title="Fare Analytics"
        subtitle="Monthly average fare and trip distance — from Hive query 2 on taxi_trips_managed"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <p className="text-slate-200 font-semibold mb-1">Monthly Average Fare</p>
          <p className="text-slate-500 text-xs mb-4">USD per trip</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyFareDistance} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis domain={[17.5, 19]} tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(v) => `$${v}`} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid #1e2d45', borderRadius: 8 }}
                labelStyle={{ color: '#e2e8f0' }}
                formatter={(v) => [`$${v}`, 'Avg Fare']}
              />
              <Line type="monotone" dataKey="avgFare" stroke="#f5c518" strokeWidth={2.5} dot={{ fill: '#f5c518', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <p className="text-slate-200 font-semibold mb-1">Monthly Average Distance</p>
          <p className="text-slate-500 text-xs mb-4">Miles per trip</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyFareDistance} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis domain={[3.8, 4.3]} tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(v) => `${v} mi`} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid #1e2d45', borderRadius: 8 }}
                labelStyle={{ color: '#e2e8f0' }}
                formatter={(v) => [`${v} mi`, 'Avg Distance']}
              />
              <Bar dataKey="avgDistance" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <p className="text-slate-200 font-semibold mb-2">Python Visualisation — Monthly Average Fare</p>
          <p className="text-slate-500 text-xs mb-3">Generated with Matplotlib from Hive results</p>
          <img src="/Graph4_Monthly_Average_Fare.png" alt="Monthly Average Fare" className="w-full rounded-lg object-contain max-h-56" />
        </Card>
        <Card>
          <p className="text-slate-200 font-semibold mb-2">Python Visualisation — Monthly Average Distance</p>
          <p className="text-slate-500 text-xs mb-3">Generated with Matplotlib from Hive results</p>
          <img src="/Graph5_Monthly_Average_Distance.png" alt="Monthly Average Distance" className="w-full rounded-lg object-contain max-h-56" />
        </Card>
      </div>
    </div>
  );
}
