import { projects, formatCurrency } from '../../data/mock';
import StatusBadge from '../ui/StatusBadge';

export default function RecentProjects() {
  return (
    <div className="bg-slate-900 border border-slate-700/50 rounded-xl p-5">
      <h3 className="text-sm font-semibold text-white mb-4">Proyectos recientes</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-slate-500 border-b border-slate-800">
              <th className="text-left font-medium pb-2 pr-4">Proyecto</th>
              <th className="text-left font-medium pb-2 pr-4">Tipo</th>
              <th className="text-left font-medium pb-2 pr-4">Director</th>
              <th className="text-right font-medium pb-2 pr-4">Presupuesto</th>
              <th className="text-right font-medium pb-2 pr-4">Gastado</th>
              <th className="text-left font-medium pb-2">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {projects.map(p => (
              <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="py-2.5 pr-4 font-medium text-white">{p.name}</td>
                <td className="py-2.5 pr-4 text-slate-400">{p.type}</td>
                <td className="py-2.5 pr-4 text-slate-400">{p.director}</td>
                <td className="py-2.5 pr-4 text-right text-slate-300">{formatCurrency(p.budget)}</td>
                <td className="py-2.5 pr-4 text-right text-slate-300">{formatCurrency(p.spent)}</td>
                <td className="py-2.5">
                  <StatusBadge status={p.status} variant="project" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
