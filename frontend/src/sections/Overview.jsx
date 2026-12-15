import StatCard from '../components/StatCard';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import { overviewStats, monthlyTrips } from '../data/projectData';

export default function Overview() {
  return (
    <div>
      <SectionHeader
        title="Project Overview"
        subtitle="NYC Yellow Taxi trip data — January, February and March 2024 · ~9.55 million records"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {overviewStats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        {monthlyTrips.map((m) => (
          <Card key={m.month}>
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-3">{m.month}</p>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400 text-sm">Trips</span>
                <span className="text-slate-100 font-semibold">{m.trips.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 text-sm">Avg Fare</span>
                <span className="text-yellow-400 font-semibold">${m.avgFare}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 text-sm">Avg Distance</span>
                <span className="text-emerald-400 font-semibold">{m.avgDistance} mi</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <p className="text-slate-400 text-xs uppercase tracking-widest mb-4">Pipeline Summary</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { label: 'Raw Records', value: '9,554,778', color: 'text-blue-400' },
            { label: 'Cleaned Records', value: '9,212,380', color: 'text-emerald-400' },
            { label: 'Removed Records', value: '342,398', color: 'text-red-400' },
            { label: 'Parquet Speedup', value: '5.89×', color: 'text-yellow-400' },
          ].map((item) => (
            <div key={item.label} className="bg-[#0f1629] rounded-lg p-4">
              <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-slate-400 text-xs mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
