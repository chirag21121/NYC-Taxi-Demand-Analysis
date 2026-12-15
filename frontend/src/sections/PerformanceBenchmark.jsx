import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CheckCircle, AlertCircle } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import { benchmarkData } from '../data/projectData';

const chartData = benchmarkData
  .filter((d) => d.measured)
  .map((d) => ({ format: d.format, queryTime: d.queryTime, storage: d.storageSize }));

export default function PerformanceBenchmark() {
  const speedup = (benchmarkData[0].queryTime / benchmarkData[1].queryTime).toFixed(2);

  return (
    <div>
      <SectionHeader
        title="Performance Benchmark"
        subtitle="CSV vs Parquet vs ORC — query execution time and storage size (03_performance_benchmark.sql)"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {benchmarkData.map((d) => (
          <Card key={d.format} className={`relative ${!d.measured ? 'opacity-60' : ''}`}>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-bold px-2 py-1 rounded ${
                d.format === 'CSV' ? 'bg-blue-500/20 text-blue-400' :
                d.format === 'Parquet' ? 'bg-emerald-500/20 text-emerald-400' :
                'bg-orange-500/20 text-orange-400'
              }`}>{d.format}</span>
              {d.measured
                ? <CheckCircle size={16} className="text-emerald-400" />
                : <AlertCircle size={16} className="text-slate-500" />}
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Records</span>
                <span className="text-slate-200">{d.records}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Avg Fare</span>
                <span className="text-yellow-400">{d.avgFare}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Query Time</span>
                <span className={d.measured ? 'text-slate-200 font-semibold' : 'text-slate-500 italic'}>
                  {d.measured ? `${d.queryTime}s` : 'Not measured'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Storage</span>
                <span className={d.measured ? 'text-slate-200 font-semibold' : 'text-slate-500 italic'}>
                  {d.measured ? `${d.storageSize} MB` : 'Not measured'}
                </span>
              </div>
            </div>
            {!d.measured && (
              <p className="text-xs text-slate-500 mt-3 border-t border-[#1e2d45] pt-2">
                ORC benchmark was not run during project execution
              </p>
            )}
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <p className="text-slate-200 font-semibold mb-1">Query Execution Time</p>
          <p className="text-slate-500 text-xs mb-4">Seconds — lower is better (measured formats only)</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
              <XAxis dataKey="format" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(v) => `${v}s`} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid #1e2d45', borderRadius: 8 }}
                formatter={(v) => [`${v}s`, 'Query Time']}
              />
              <Bar dataKey="queryTime" name="Query Time (s)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <p className="text-slate-200 font-semibold mb-1">Storage Size</p>
          <p className="text-slate-500 text-xs mb-4">Megabytes — lower is better (measured formats only)</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
              <XAxis dataKey="format" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(v) => `${v} MB`} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid #1e2d45', borderRadius: 8 }}
                formatter={(v) => [`${v} MB`, 'Storage']}
              />
              <Bar dataKey="storage" name="Storage (MB)" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="border-yellow-400/20 bg-gradient-to-r from-yellow-400/5 to-transparent">
        <div className="flex items-center gap-4">
          <div className="text-4xl font-black text-yellow-400">{speedup}×</div>
          <div>
            <p className="text-slate-200 font-semibold">Parquet query speedup over CSV</p>
            <p className="text-slate-400 text-sm">7.549s (CSV) → 1.281s (Parquet) on the same 9,554,778-record dataset</p>
            <p className="text-slate-500 text-xs mt-1">Parquet also reduced storage by 130 MB (16.7% smaller than CSV)</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
