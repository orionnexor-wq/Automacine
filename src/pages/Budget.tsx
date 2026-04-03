import { useState } from 'react';
import Header from '../components/layout/Header';
import StatusBadge from '../components/ui/StatusBadge';
import { budgetItems, projects, formatCurrency, type BudgetItem } from '../data/mock';

export default function Budget() {
  const [selectedProject, setSelectedProject] = useState('p1');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [items, setItems] = useState<BudgetItem[]>(budgetItems);

  const filtered = items
    .filter(b => b.projectId === selectedProject)
    .filter(b => selectedCategory === 'all' || b.category === selectedCategory);

  const categories = [...new Set(items.filter(b => b.projectId === selectedProject).map(b => b.category))];

  const totals = filtered.reduce(
    (acc, b) => ({
      estimated: acc.estimated + b.estimated,
      actual: acc.actual + b.actual,
      committed: acc.committed + b.committed,
    }),
    { estimated: 0, actual: 0, committed: 0 }
  );

  const handleEdit = (id: string, field: 'estimated' | 'actual' | 'committed', value: string) => {
    const num = parseInt(value.replace(/\D/g, ''), 10) || 0;
    setItems(prev =>
      prev.map(b => {
        if (b.id !== id) return b;
        const updated = { ...b, [field]: num };
        const diff = updated.estimated - updated.actual - updated.committed;
        updated.status = diff < 0 ? 'critico' : diff < updated.estimated * 0.1 ? 'alerta' : 'ok';
        return updated;
      })
    );
  };

  return (
    <div>
      <Header title="Presupuesto" subtitle="Detalle por categoría y subcategoría" />
      <div className="p-6 space-y-4">
        {/* Filters */}
        <div className="flex items-center gap-3">
          <select
            value={selectedProject}
            onChange={e => { setSelectedProject(e.target.value); setSelectedCategory('all'); }}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-500"
          >
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-500"
          >
            <option value="all">Todas las categorías</option>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <div className="ml-auto flex items-center gap-4 text-xs text-slate-500">
            <span>Click en un monto para editar</span>
          </div>
        </div>

        {/* Table */}
        <div className="bg-slate-900 border border-slate-700/50 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="text-left font-medium px-4 py-3">Categoría</th>
                  <th className="text-left font-medium px-4 py-3">Subcategoría</th>
                  <th className="text-right font-medium px-4 py-3">Estimado</th>
                  <th className="text-right font-medium px-4 py-3">Gasto real</th>
                  <th className="text-right font-medium px-4 py-3">Comprometido</th>
                  <th className="text-right font-medium px-4 py-3">Diferencia</th>
                  <th className="text-center font-medium px-4 py-3">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filtered.map(item => {
                  const diff = item.estimated - item.actual - item.committed;
                  const isEditing = editingId === item.id;

                  return (
                    <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 py-2.5 text-slate-400 text-xs">{item.category}</td>
                      <td className="px-4 py-2.5 text-white text-xs font-medium">{item.subcategory}</td>
                      <EditableCell
                        value={item.estimated}
                        isEditing={isEditing}
                        onEdit={() => setEditingId(item.id)}
                        onChange={(v) => handleEdit(item.id, 'estimated', v)}
                        onBlur={() => setEditingId(null)}
                      />
                      <EditableCell
                        value={item.actual}
                        isEditing={isEditing}
                        onEdit={() => setEditingId(item.id)}
                        onChange={(v) => handleEdit(item.id, 'actual', v)}
                        onBlur={() => setEditingId(null)}
                      />
                      <EditableCell
                        value={item.committed}
                        isEditing={isEditing}
                        onEdit={() => setEditingId(item.id)}
                        onChange={(v) => handleEdit(item.id, 'committed', v)}
                        onBlur={() => setEditingId(null)}
                      />
                      <td className={`px-4 py-2.5 text-right text-xs font-mono ${
                        diff < 0 ? 'text-red-400' : diff < item.estimated * 0.1 ? 'text-amber-400' : 'text-emerald-400'
                      }`}>
                        {formatCurrency(diff)}
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <StatusBadge status={item.status} variant="budget" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-slate-800/30 border-t border-slate-700 font-medium">
                  <td className="px-4 py-3 text-xs text-slate-400" colSpan={2}>TOTAL</td>
                  <td className="px-4 py-3 text-right text-xs text-white">{formatCurrency(totals.estimated)}</td>
                  <td className="px-4 py-3 text-right text-xs text-white">{formatCurrency(totals.actual)}</td>
                  <td className="px-4 py-3 text-right text-xs text-white">{formatCurrency(totals.committed)}</td>
                  <td className={`px-4 py-3 text-right text-xs font-mono ${
                    (totals.estimated - totals.actual - totals.committed) < 0 ? 'text-red-400' : 'text-emerald-400'
                  }`}>
                    {formatCurrency(totals.estimated - totals.actual - totals.committed)}
                  </td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function EditableCell({
  value,
  isEditing,
  onEdit,
  onChange,
  onBlur,
}: {
  value: number;
  isEditing: boolean;
  onEdit: () => void;
  onChange: (v: string) => void;
  onBlur: () => void;
}) {
  if (isEditing) {
    return (
      <td className="px-4 py-2.5 text-right">
        <input
          type="text"
          defaultValue={value}
          onChange={e => onChange(e.target.value)}
          onBlur={onBlur}
          autoFocus
          className="w-24 bg-slate-700 border border-blue-500 rounded px-2 py-1 text-xs text-white text-right focus:outline-none"
        />
      </td>
    );
  }

  return (
    <td
      className="px-4 py-2.5 text-right text-xs text-slate-300 cursor-pointer hover:text-blue-400 transition-colors"
      onClick={onEdit}
    >
      {formatCurrency(value)}
    </td>
  );
}
