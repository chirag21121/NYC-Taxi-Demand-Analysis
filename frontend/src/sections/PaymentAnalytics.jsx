import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import { paymentDistribution, paymentByHour } from '../data/projectData';

const PIE_COLORS = ['#3b82f6', '#10b981', '#f97316', '#ef4444'];

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, pct }) => {
  const RADIAN = Math.PI / 180;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${pct}%`}
    </text>
  );
};

export default function PaymentAnalytics() {
  return (
    <div>
      <SectionHeader
        title="Payment Analytics"
        subtitle="Payment type distribution — from Hive query on taxi_trips_full_parquet (04_payment_analysis.sql)"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <p className="text-slate-200 font-semibold mb-1">Payment Type Distribution</p>
          <p className="text-slate-500 text-xs mb-4">NYC TLC codes: 1=Credit Card, 2=Cash, 3=No Charge, 4=Dispute</p>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={paymentDistribution}
                dataKey="trips"
                nameKey="type"
                cx="50%"
                cy="50%"
                outerRadius={90}
                labelLine={false}
                label={renderCustomLabel}
              >
                {paymentDistribution.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid #1e2d45', borderRadius: 8 }}
                formatter={(v, n) => [v.toLocaleString() + ' trips', n]}
              />
              <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <p className="text-slate-200 font-semibold mb-4">Payment Breakdown</p>
          <div className="space-y-3">
            {paymentDistribution.map((p, i) => (
              <div key={p.type}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300">{p.type}</span>
                  <span className="text-slate-400">{p.trips.toLocaleString()} trips · {p.pct}%</span>
                </div>
                <div className="h-2 bg-[#0f1629] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${p.pct}%`, backgroundColor: PIE_COLORS[i] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <p className="text-slate-200 font-semibold mb-1">Payment Type by Pickup Hour</p>
        <p className="text-slate-500 text-xs mb-4">Stacked trip counts per payment type across the day</p>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={paymentByHour} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
            <XAxis dataKey="hour" tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(v) => `${v}:00`} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{ background: '#0f1629', border: '1px solid #1e2d45', borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: '#e2e8f0' }}
              labelFormatter={(v) => `${v}:00`}
              formatter={(v, n) => [v.toLocaleString(), n]}
            />
            <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
            <Bar dataKey="creditCard" name="Credit Card" stackId="a" fill="#3b82f6" />
            <Bar dataKey="cash" name="Cash" stackId="a" fill="#10b981" />
            <Bar dataKey="noCharge" name="No Charge" stackId="a" fill="#f97316" />
            <Bar dataKey="dispute" name="Dispute" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
