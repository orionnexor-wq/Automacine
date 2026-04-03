import { AlertTriangle, CreditCard, Calendar } from 'lucide-react';
import { alerts } from '../../data/mock';

const iconMap = {
  excedido: AlertTriangle,
  pago: CreditCard,
  jornada: Calendar,
};

const severityColor = {
  alta: 'border-l-red-500 bg-red-500/5',
  media: 'border-l-amber-500 bg-amber-500/5',
  baja: 'border-l-blue-500 bg-blue-500/5',
};

const typeLabel = {
  excedido: 'Rubro excedido',
  pago: 'Pago próximo',
  jornada: 'Jornada próxima',
};

export default function AlertsPanel() {
  return (
    <div className="bg-slate-900 border border-slate-700/50 rounded-xl p-5">
      <h3 className="text-sm font-semibold text-white mb-4">Alertas activas</h3>
      <div className="space-y-2 max-h-80 overflow-y-auto">
        {alerts.map(alert => {
          const Icon = iconMap[alert.type];
          return (
            <div
              key={alert.id}
              className={`border-l-2 rounded-r-lg px-3 py-2.5 ${severityColor[alert.severity]}`}
            >
              <div className="flex items-start gap-2.5">
                <Icon size={14} className="text-slate-400 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-medium text-white">{alert.title}</p>
                    <span className="text-[10px] text-slate-500">{typeLabel[alert.type]}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{alert.description}</p>
                  <p className="text-[10px] text-slate-600 mt-1">{alert.date}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
