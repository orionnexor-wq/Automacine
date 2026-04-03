import { DollarSign, TrendingDown, Clock, Wallet, CreditCard, Users } from 'lucide-react';
import Header from '../components/layout/Header';
import StatCard from '../components/dashboard/StatCard';
import BudgetChart from '../components/dashboard/BudgetChart';
import AlertsPanel from '../components/dashboard/AlertsPanel';
import RecentProjects from '../components/dashboard/RecentProjects';
import { getBudgetSummary, formatCurrency } from '../data/mock';

export default function Dashboard() {
  const summary = getBudgetSummary('p1');

  const stats = [
    { label: 'Presupuesto total', value: formatCurrency(summary.estimated), icon: DollarSign, color: 'bg-blue-500/15 text-blue-400', subtitle: 'Cruces del Sur' },
    { label: 'Gasto real', value: formatCurrency(summary.actual), icon: TrendingDown, color: 'bg-emerald-500/15 text-emerald-400', subtitle: `${((summary.actual / summary.estimated) * 100).toFixed(1)}% ejecutado` },
    { label: 'Comprometido', value: formatCurrency(summary.committed), icon: Clock, color: 'bg-amber-500/15 text-amber-400', subtitle: 'Contratos vigentes' },
    { label: 'Saldo disponible', value: formatCurrency(summary.available), icon: Wallet, color: summary.available > 0 ? 'bg-cyan-500/15 text-cyan-400' : 'bg-red-500/15 text-red-400', subtitle: `${((summary.available / summary.estimated) * 100).toFixed(1)}% restante` },
    { label: 'Pagos pendientes', value: String(summary.pendingPayments), icon: CreditCard, color: 'bg-purple-500/15 text-purple-400', subtitle: 'Próximos 7 días' },
    { label: 'Proveedores activos', value: String(summary.activeProviders), icon: Users, color: 'bg-indigo-500/15 text-indigo-400', subtitle: 'En proyecto actual' },
  ];

  return (
    <div>
      <Header title="Dashboard" subtitle="Cruces del Sur — Largometraje ficción" />
      <div className="p-6 space-y-6">
        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map(s => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        {/* Chart + Alerts */}
        <div className="grid grid-cols-5 gap-4">
          <div className="col-span-3">
            <BudgetChart />
          </div>
          <div className="col-span-2">
            <AlertsPanel />
          </div>
        </div>

        {/* Recent projects */}
        <RecentProjects />
      </div>
    </div>
  );
}
