import { useState } from 'react';
import { X, Plus, Phone, Mail, Building, FileText } from 'lucide-react';
import Header from '../components/layout/Header';
import StatusBadge from '../components/ui/StatusBadge';
import { providers, type Provider } from '../data/mock';

export default function Providers() {
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all');

  const categories = [...new Set(providers.map(p => p.category))];
  const filtered = filter === 'all' ? providers : providers.filter(p => p.category === filter);

  return (
    <div>
      <Header title="Proveedores" subtitle="Directorio de proveedores y servicios" />
      <div className="p-6 space-y-4">
        {/* Toolbar */}
        <div className="flex items-center gap-3">
          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-500"
          >
            <option value="all">Todos los rubros</option>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <button
            onClick={() => setShowForm(true)}
            className="ml-auto flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={16} />
            Nuevo proveedor
          </button>
        </div>

        <div className="flex gap-4">
          {/* Table */}
          <div className={`bg-slate-900 border border-slate-700/50 rounded-xl overflow-hidden transition-all ${selectedProvider ? 'flex-1' : 'w-full'}`}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
                    <th className="text-left font-medium px-4 py-3">Nombre</th>
                    <th className="text-left font-medium px-4 py-3">Rubro</th>
                    <th className="text-left font-medium px-4 py-3">Empresa</th>
                    <th className="text-left font-medium px-4 py-3">Contacto</th>
                    <th className="text-left font-medium px-4 py-3">Cond. pago</th>
                    <th className="text-center font-medium px-4 py-3">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {filtered.map(p => (
                    <tr
                      key={p.id}
                      onClick={() => setSelectedProvider(p)}
                      className={`cursor-pointer transition-colors ${
                        selectedProvider?.id === p.id
                          ? 'bg-blue-600/10 border-l-2 border-l-blue-500'
                          : 'hover:bg-slate-800/30'
                      }`}
                    >
                      <td className="px-4 py-2.5 text-white text-xs font-medium">{p.name}</td>
                      <td className="px-4 py-2.5 text-slate-400 text-xs">{p.category}</td>
                      <td className="px-4 py-2.5 text-slate-400 text-xs">{p.company}</td>
                      <td className="px-4 py-2.5 text-slate-400 text-xs">{p.contact}</td>
                      <td className="px-4 py-2.5 text-slate-400 text-xs">{p.paymentTerms}</td>
                      <td className="px-4 py-2.5 text-center">
                        <StatusBadge status={p.status} variant="provider" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detail panel */}
          {selectedProvider && (
            <ProviderDetail provider={selectedProvider} onClose={() => setSelectedProvider(null)} />
          )}
        </div>
      </div>

      {/* New provider modal */}
      {showForm && <NewProviderModal onClose={() => setShowForm(false)} />}
    </div>
  );
}

function ProviderDetail({ provider, onClose }: { provider: Provider; onClose: () => void }) {
  return (
    <div className="w-80 bg-slate-900 border border-slate-700/50 rounded-xl p-5 shrink-0">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">{provider.name}</h3>
          <p className="text-xs text-slate-500">{provider.category}</p>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-lg transition-colors">
          <X size={16} className="text-slate-500" />
        </button>
      </div>

      <div className="space-y-3">
        <DetailRow icon={Building} label="Empresa" value={provider.company} />
        <DetailRow icon={Mail} label="Email" value={provider.email} />
        <DetailRow icon={Phone} label="Teléfono" value={provider.phone} />
        <DetailRow icon={FileText} label="CUIT" value={provider.cuit} />

        <div className="pt-3 border-t border-slate-800">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Condición de pago</p>
          <p className="text-xs text-slate-300">{provider.paymentTerms}</p>
        </div>

        <div className="pt-3 border-t border-slate-800">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Estado</p>
          <StatusBadge status={provider.status} variant="provider" />
        </div>

        <div className="pt-3 border-t border-slate-800">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Notas</p>
          <p className="text-xs text-slate-400 leading-relaxed">{provider.notes}</p>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <Icon size={14} className="text-slate-600 shrink-0" />
      <div className="min-w-0">
        <p className="text-[10px] text-slate-500">{label}</p>
        <p className="text-xs text-slate-300 truncate">{value}</p>
      </div>
    </div>
  );
}

function NewProviderModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-lg">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold text-white">Nuevo proveedor</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-lg transition-colors">
            <X size={18} className="text-slate-500" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Nombre', placeholder: 'Nombre del proveedor' },
            { label: 'Rubro', placeholder: 'Ej: Iluminación' },
            { label: 'Empresa', placeholder: 'Razón social' },
            { label: 'Contacto', placeholder: 'Persona de contacto' },
            { label: 'Email', placeholder: 'email@ejemplo.com' },
            { label: 'Teléfono', placeholder: '+54 11 ...' },
            { label: 'CUIT', placeholder: '30-12345678-9' },
            { label: 'Cond. de pago', placeholder: 'Ej: 30 días factura' },
          ].map(field => (
            <div key={field.label}>
              <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1">
                {field.label}
              </label>
              <input
                type="text"
                placeholder={field.placeholder}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>
          ))}
        </div>

        <div className="mt-4">
          <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1">Notas</label>
          <textarea
            rows={2}
            placeholder="Notas adicionales..."
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>

        <div className="flex justify-end gap-2 mt-5">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
          >
            Guardar proveedor
          </button>
        </div>
      </div>
    </div>
  );
}
