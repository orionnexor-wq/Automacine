import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, Users, Film, ChevronRight } from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/presupuesto', icon: Wallet, label: 'Presupuesto' },
  { to: '/proveedores', icon: Users, label: 'Proveedores' },
];

const futureItems = [
  { label: 'Órdenes de compra', disabled: true },
  { label: 'Calendario / Rodaje', disabled: true },
  { label: 'Documentos', disabled: true },
];

export default function Sidebar() {
  return (
    <aside className="w-60 bg-slate-900 border-r border-slate-700/50 flex flex-col min-h-screen fixed left-0 top-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-700/50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Film size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-white tracking-tight">CineDash</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">Producción</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="px-3 mb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Principal</p>
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-blue-600/15 text-blue-400 font-medium'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`
            }
          >
            <item.icon size={18} />
            <span>{item.label}</span>
            {item.to !== '/' ? null : null}
          </NavLink>
        ))}

        <div className="pt-6">
          <p className="px-3 mb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Próximamente</p>
          {futureItems.map(item => (
            <div
              key={item.label}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-600 cursor-not-allowed"
            >
              <ChevronRight size={16} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-700/50">
        <p className="text-[10px] text-slate-600">Fase 1 — v0.1.0</p>
      </div>
    </aside>
  );
}
