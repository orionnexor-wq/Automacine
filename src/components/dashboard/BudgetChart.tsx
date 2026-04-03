import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getBudgetByCategory } from '../../data/mock';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-xs">
      <p className="font-medium text-white mb-1">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} style={{ color: entry.color }}>
          {entry.name}: ${(entry.value / 1000).toFixed(0)}K
        </p>
      ))}
    </div>
  );
};

export default function BudgetChart() {
  const data = getBudgetByCategory('p1').map(d => ({
    name: d.category.length > 12 ? d.category.slice(0, 12) + '...' : d.category,
    Estimado: d.estimated,
    Real: d.actual,
    Comprometido: d.committed,
  }));

  return (
    <div className="bg-slate-900 border border-slate-700/50 rounded-xl p-5">
      <h3 className="text-sm font-semibold text-white mb-4">Presupuesto vs Real por categoría</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <XAxis
              dataKey="name"
              tick={{ fill: '#64748b', fontSize: 10 }}
              axisLine={{ stroke: '#334155' }}
              tickLine={false}
              angle={-35}
              textAnchor="end"
              height={70}
            />
            <YAxis
              tick={{ fill: '#64748b', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 11, color: '#94a3b8' }}
            />
            <Bar dataKey="Estimado" fill="#3b82f6" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Real" fill="#22c55e" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Comprometido" fill="#f59e0b" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
