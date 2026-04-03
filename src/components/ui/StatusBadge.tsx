interface StatusBadgeProps {
  status: string;
  variant?: 'budget' | 'provider' | 'project';
}

const budgetColors: Record<string, string> = {
  ok: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  alerta: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  critico: 'bg-red-500/15 text-red-400 border-red-500/30',
};

const providerColors: Record<string, string> = {
  Activo: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Inactivo: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
  Pendiente: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
};

const projectColors: Record<string, string> = {
  'En curso': 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  'Pre-producción': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  'Post-producción': 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  'Finalizado': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
};

export default function StatusBadge({ status, variant = 'budget' }: StatusBadgeProps) {
  const colors = variant === 'budget' ? budgetColors : variant === 'provider' ? providerColors : projectColors;
  const colorClass = colors[status] || 'bg-slate-500/15 text-slate-400 border-slate-500/30';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}>
      {status === 'ok' ? 'OK' : status === 'alerta' ? 'Alerta' : status === 'critico' ? 'Crítico' : status}
    </span>
  );
}
