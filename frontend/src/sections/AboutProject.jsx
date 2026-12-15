import { Container, Database, Code2, Filter, BarChart3, Server, LineChart } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import { technologies } from '../data/projectData';

const iconMap = { Container, Database, Code2, Filter, BarChart3, Server, LineChart };

const colorMap = {
  blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  accent: 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20',
  green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  orange: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  red: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export default function AboutProject() {
  return (
    <div>
      <SectionHeader
        title="About This Project"
        subtitle="Big Data pipeline architecture — Docker · Hadoop HDFS · MapReduce · Pig · Hive · PostgreSQL · Python"
      />

      <Card className="mb-6">
        <p className="text-slate-200 font-semibold mb-3">Project Summary</p>
        <p className="text-slate-400 text-sm leading-relaxed">
          This project analyses approximately <span className="text-slate-200 font-medium">9.55 million</span> NYC Yellow Taxi
          trip records from January–March 2024 using a fully containerised Big Data stack. The pipeline ingests raw CSV data
          into <span className="text-slate-200 font-medium">HDFS</span>, processes it with{' '}
          <span className="text-slate-200 font-medium">Java MapReduce</span> and{' '}
          <span className="text-slate-200 font-medium">Apache Pig</span>, then performs SQL-based analysis and format
          benchmarking with <span className="text-slate-200 font-medium">Apache Hive</span>. Results are visualised using{' '}
          <span className="text-slate-200 font-medium">Python and Matplotlib</span>.
        </p>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {technologies.map((tech) => {
          const Icon = iconMap[tech.icon];
          const c = colorMap[tech.color];
          return (
            <Card key={tech.name} className="hover:bg-[#1a2235] transition-colors">
              <div className="flex items-start gap-4">
                <div className={`border rounded-lg p-2.5 shrink-0 ${c}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-slate-200 font-semibold text-sm mb-1">{tech.name}</p>
                  <p className="text-slate-400 text-xs leading-relaxed">{tech.description}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card>
        <p className="text-slate-200 font-semibold mb-4">Pipeline Architecture</p>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { label: 'NYC TLC CSV', color: 'bg-slate-700 text-slate-300' },
            { label: '→', color: 'text-slate-500' },
            { label: 'HDFS', color: 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20' },
            { label: '→', color: 'text-slate-500' },
            { label: 'MapReduce', color: 'bg-green-500/10 text-green-400 border border-green-500/20' },
            { label: '+', color: 'text-slate-500' },
            { label: 'Apache Pig', color: 'bg-purple-500/10 text-purple-400 border border-purple-500/20' },
            { label: '→', color: 'text-slate-500' },
            { label: 'Apache Hive', color: 'bg-orange-500/10 text-orange-400 border border-orange-500/20' },
            { label: '→', color: 'text-slate-500' },
            { label: 'ORC / Parquet', color: 'bg-blue-500/10 text-blue-400 border border-blue-500/20' },
            { label: '→', color: 'text-slate-500' },
            { label: 'Python Charts', color: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' },
          ].map((item, i) => (
            item.label === '→' || item.label === '+' ? (
              <span key={i} className={`font-bold ${item.color}`}>{item.label}</span>
            ) : (
              <span key={i} className={`px-2 py-1 rounded font-medium ${item.color}`}>{item.label}</span>
            )
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-[#1e2d45] grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-center">
          {[
            { label: 'Dataset Period', value: 'Jan–Mar 2024' },
            { label: 'Raw Records', value: '9,554,778' },
            { label: 'Cleaned Records', value: '9,212,380' },
            { label: 'Storage Formats', value: 'CSV · ORC · Parquet' },
          ].map((item) => (
            <div key={item.label} className="bg-[#0f1629] rounded-lg p-3">
              <p className="text-slate-200 font-semibold">{item.value}</p>
              <p className="text-slate-500 mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
