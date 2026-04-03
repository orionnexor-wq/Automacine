// ============================================================
// MOCK DATA — Producción Audiovisual / Cine
// Proyecto principal: "Cruces del Sur" (largometraje ficción)
// ============================================================

export interface Project {
  id: string;
  name: string;
  type: string;
  status: 'En curso' | 'Pre-producción' | 'Post-producción' | 'Finalizado';
  director: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
}

export interface BudgetItem {
  id: string;
  projectId: string;
  category: string;
  subcategory: string;
  estimated: number;
  actual: number;
  committed: number;
  status: 'ok' | 'alerta' | 'critico';
}

export interface Provider {
  id: string;
  name: string;
  category: string;
  contact: string;
  email: string;
  phone: string;
  company: string;
  paymentTerms: string;
  status: 'Activo' | 'Inactivo' | 'Pendiente';
  projectId: string;
  notes: string;
  cuit: string;
}

export interface Alert {
  id: string;
  type: 'excedido' | 'pago' | 'jornada';
  title: string;
  description: string;
  date: string;
  severity: 'alta' | 'media' | 'baja';
}

// --- PROYECTOS ---
export const projects: Project[] = [
  {
    id: 'p1',
    name: 'Cruces del Sur',
    type: 'Largometraje ficción',
    status: 'En curso',
    director: 'Martín Rejtman',
    startDate: '2026-02-01',
    endDate: '2026-07-30',
    budget: 4_500_000,
    spent: 2_180_000,
  },
  {
    id: 'p2',
    name: 'Tierra Roja',
    type: 'Documental',
    status: 'Pre-producción',
    director: 'Lucrecia Martel',
    startDate: '2026-05-15',
    endDate: '2026-10-30',
    budget: 1_800_000,
    spent: 220_000,
  },
  {
    id: 'p3',
    name: 'Spot Banco Nación',
    type: 'Publicidad',
    status: 'Post-producción',
    director: 'Santiago Mitre',
    startDate: '2026-03-01',
    endDate: '2026-04-15',
    budget: 950_000,
    spent: 870_000,
  },
  {
    id: 'p4',
    name: 'Serie "Mareas"',
    type: 'Serie ficción',
    status: 'Pre-producción',
    director: 'Ana Katz',
    startDate: '2026-06-01',
    endDate: '2027-02-28',
    budget: 12_000_000,
    spent: 450_000,
  },
];

// --- PRESUPUESTO (Cruces del Sur) ---
export const budgetItems: BudgetItem[] = [
  // Guión y desarrollo
  { id: 'b1', projectId: 'p1', category: 'Guión y desarrollo', subcategory: 'Guionista', estimated: 180_000, actual: 180_000, committed: 0, status: 'ok' },
  { id: 'b2', projectId: 'p1', category: 'Guión y desarrollo', subcategory: 'Derechos de autor', estimated: 50_000, actual: 50_000, committed: 0, status: 'ok' },
  { id: 'b3', projectId: 'p1', category: 'Guión y desarrollo', subcategory: 'Investigación', estimated: 30_000, actual: 35_000, committed: 0, status: 'alerta' },

  // Dirección
  { id: 'b4', projectId: 'p1', category: 'Dirección', subcategory: 'Director', estimated: 350_000, actual: 175_000, committed: 175_000, status: 'ok' },
  { id: 'b5', projectId: 'p1', category: 'Dirección', subcategory: 'Asistentes de dirección', estimated: 120_000, actual: 60_000, committed: 60_000, status: 'ok' },

  // Elenco
  { id: 'b6', projectId: 'p1', category: 'Elenco', subcategory: 'Protagonistas', estimated: 400_000, actual: 250_000, committed: 150_000, status: 'ok' },
  { id: 'b7', projectId: 'p1', category: 'Elenco', subcategory: 'Secundarios', estimated: 180_000, actual: 120_000, committed: 80_000, status: 'critico' },
  { id: 'b8', projectId: 'p1', category: 'Elenco', subcategory: 'Extras', estimated: 60_000, actual: 45_000, committed: 25_000, status: 'critico' },
  { id: 'b9', projectId: 'p1', category: 'Elenco', subcategory: 'Casting', estimated: 40_000, actual: 40_000, committed: 0, status: 'ok' },

  // Equipo técnico
  { id: 'b10', projectId: 'p1', category: 'Equipo técnico', subcategory: 'Director de fotografía', estimated: 280_000, actual: 140_000, committed: 140_000, status: 'ok' },
  { id: 'b11', projectId: 'p1', category: 'Equipo técnico', subcategory: 'Sonidista', estimated: 120_000, actual: 60_000, committed: 60_000, status: 'ok' },
  { id: 'b12', projectId: 'p1', category: 'Equipo técnico', subcategory: 'Gaffer / Eléctricos', estimated: 90_000, actual: 50_000, committed: 45_000, status: 'alerta' },
  { id: 'b13', projectId: 'p1', category: 'Equipo técnico', subcategory: 'Grip', estimated: 70_000, actual: 35_000, committed: 35_000, status: 'ok' },

  // Arte y escenografía
  { id: 'b14', projectId: 'p1', category: 'Arte y escenografía', subcategory: 'Director de arte', estimated: 200_000, actual: 100_000, committed: 100_000, status: 'ok' },
  { id: 'b15', projectId: 'p1', category: 'Arte y escenografía', subcategory: 'Escenografía', estimated: 150_000, actual: 110_000, committed: 60_000, status: 'critico' },
  { id: 'b16', projectId: 'p1', category: 'Arte y escenografía', subcategory: 'Vestuario', estimated: 100_000, actual: 75_000, committed: 30_000, status: 'alerta' },
  { id: 'b17', projectId: 'p1', category: 'Arte y escenografía', subcategory: 'Maquillaje y peinado', estimated: 60_000, actual: 30_000, committed: 30_000, status: 'ok' },
  { id: 'b18', projectId: 'p1', category: 'Arte y escenografía', subcategory: 'Utilería', estimated: 80_000, actual: 65_000, committed: 20_000, status: 'alerta' },

  // Locaciones
  { id: 'b19', projectId: 'p1', category: 'Locaciones', subcategory: 'Alquiler locaciones', estimated: 200_000, actual: 130_000, committed: 80_000, status: 'alerta' },
  { id: 'b20', projectId: 'p1', category: 'Locaciones', subcategory: 'Permisos municipales', estimated: 40_000, actual: 40_000, committed: 0, status: 'ok' },

  // Equipamiento
  { id: 'b21', projectId: 'p1', category: 'Equipamiento', subcategory: 'Cámaras y ópticas', estimated: 250_000, actual: 0, committed: 250_000, status: 'ok' },
  { id: 'b22', projectId: 'p1', category: 'Equipamiento', subcategory: 'Iluminación', estimated: 120_000, actual: 0, committed: 120_000, status: 'ok' },
  { id: 'b23', projectId: 'p1', category: 'Equipamiento', subcategory: 'Sonido (equipos)', estimated: 80_000, actual: 0, committed: 80_000, status: 'ok' },

  // Producción (logística)
  { id: 'b24', projectId: 'p1', category: 'Producción', subcategory: 'Catering', estimated: 180_000, actual: 95_000, committed: 85_000, status: 'ok' },
  { id: 'b25', projectId: 'p1', category: 'Producción', subcategory: 'Transporte', estimated: 150_000, actual: 90_000, committed: 70_000, status: 'alerta' },
  { id: 'b26', projectId: 'p1', category: 'Producción', subcategory: 'Hospedaje', estimated: 100_000, actual: 60_000, committed: 40_000, status: 'ok' },
  { id: 'b27', projectId: 'p1', category: 'Producción', subcategory: 'Seguros', estimated: 80_000, actual: 80_000, committed: 0, status: 'ok' },

  // Post-producción
  { id: 'b28', projectId: 'p1', category: 'Post-producción', subcategory: 'Edición', estimated: 200_000, actual: 0, committed: 200_000, status: 'ok' },
  { id: 'b29', projectId: 'p1', category: 'Post-producción', subcategory: 'Color grading', estimated: 120_000, actual: 0, committed: 0, status: 'ok' },
  { id: 'b30', projectId: 'p1', category: 'Post-producción', subcategory: 'VFX', estimated: 150_000, actual: 0, committed: 80_000, status: 'ok' },
  { id: 'b31', projectId: 'p1', category: 'Post-producción', subcategory: 'Música original', estimated: 100_000, actual: 0, committed: 0, status: 'ok' },
  { id: 'b32', projectId: 'p1', category: 'Post-producción', subcategory: 'Mezcla de sonido', estimated: 80_000, actual: 0, committed: 0, status: 'ok' },
  { id: 'b33', projectId: 'p1', category: 'Post-producción', subcategory: 'DCP / Deliverables', estimated: 60_000, actual: 0, committed: 0, status: 'ok' },

  // Administrativo
  { id: 'b34', projectId: 'p1', category: 'Administrativo', subcategory: 'Productor ejecutivo', estimated: 250_000, actual: 125_000, committed: 125_000, status: 'ok' },
  { id: 'b35', projectId: 'p1', category: 'Administrativo', subcategory: 'Contador / Legal', estimated: 60_000, actual: 30_000, committed: 30_000, status: 'ok' },
  { id: 'b36', projectId: 'p1', category: 'Administrativo', subcategory: 'Imprevistos (5%)', estimated: 225_000, actual: 10_000, committed: 0, status: 'ok' },
];

// --- PROVEEDORES ---
export const providers: Provider[] = [
  {
    id: 'v1', name: 'Cámara Lucida', category: 'Equipamiento cámara', contact: 'Sebastián Morales',
    email: 'smorales@camaralucida.com.ar', phone: '+54 11 4555-2200', company: 'Cámara Lúcida SRL',
    paymentTerms: '50% anticipo, 50% devolución', status: 'Activo', projectId: 'p1',
    notes: 'ARRI Alexa Mini LF + set de Cooke S7. Reserva confirmada semanas 14-22.', cuit: '30-71234567-8',
  },
  {
    id: 'v2', name: 'Luz del Sur', category: 'Iluminación', contact: 'Patricia Gómez',
    email: 'patricia@luzdelsur.com', phone: '+54 11 4777-3300', company: 'Luz del Sur SA',
    paymentTerms: 'Mensual contra entrega', status: 'Activo', projectId: 'p1',
    notes: 'Kit ARRI SkyPanel + HMI 18K + 12K. Incluye gaffer truck.', cuit: '30-70987654-3',
  },
  {
    id: 'v3', name: 'Del Plata Catering', category: 'Catering', contact: 'Marcela Ríos',
    email: 'info@delplatacatering.com', phone: '+54 11 4333-1100', company: 'Del Plata Catering',
    paymentTerms: 'Semanal anticipado', status: 'Activo', projectId: 'p1',
    notes: '60 personas/día. Menú con opción vegana y celíaca.', cuit: '20-28456789-1',
  },
  {
    id: 'v4', name: 'Cinecolor', category: 'Post-producción', contact: 'Diego Fernández',
    email: 'diego.f@cinecolor.com.ar', phone: '+54 11 4862-5500', company: 'Cinecolor Argentina',
    paymentTerms: '30 días factura', status: 'Pendiente', projectId: 'p1',
    notes: 'Color grading DaVinci + DCP mastering. Cotización en revisión.', cuit: '30-50123456-7',
  },
  {
    id: 'v5', name: 'Rodrigo Espinosa', category: 'Sonido', contact: 'Rodrigo Espinosa',
    email: 'rodrigo@soundpost.com.ar', phone: '+54 11 5555-8800', company: 'Sound Post Studio',
    paymentTerms: '3 pagos iguales', status: 'Activo', projectId: 'p1',
    notes: 'Grabación set + foley + mezcla 5.1. Trabaja con Pro Tools HDX.', cuit: '20-31234567-0',
  },
  {
    id: 'v6', name: 'Transporte Austral', category: 'Transporte', contact: 'Néstor Aguirre',
    email: 'nestor@transporteaustral.com.ar', phone: '+54 11 4666-4400', company: 'Transporte Austral SRL',
    paymentTerms: 'Semanal contra remito', status: 'Activo', projectId: 'p1',
    notes: '2 combis 15 pax + camión de carga. Jornadas de 12hs.', cuit: '30-71555555-2',
  },
  {
    id: 'v7', name: 'Estudio Paraná', category: 'Locaciones', contact: 'Laura Martínez',
    email: 'laura@estudioparana.com', phone: '+54 11 4222-9900', company: 'Estudio Paraná',
    paymentTerms: 'Por jornada anticipado', status: 'Activo', projectId: 'p1',
    notes: 'Set de 400m2 con ciclorama. Semanas 16-18 confirmadas.', cuit: '30-70222333-5',
  },
  {
    id: 'v8', name: 'VFX House', category: 'Post-producción', contact: 'Tomás Quiroga',
    email: 'tomas@vfxhouse.com.ar', phone: '+54 11 5111-7700', company: 'VFX House Argentina',
    paymentTerms: '40% inicio, 60% entrega', status: 'Pendiente', projectId: 'p1',
    notes: '35 planos VFX estimados. Nuke + Houdini.', cuit: '30-71888999-4',
  },
  {
    id: 'v9', name: 'Seguros Film', category: 'Seguros', contact: 'Andrea López',
    email: 'andrea@segurosfilm.com.ar', phone: '+54 11 4888-2200', company: 'Seguros Film SA',
    paymentTerms: 'Pago único anual', status: 'Activo', projectId: 'p1',
    notes: 'Póliza todo riesgo rodaje + equipo + responsabilidad civil.', cuit: '30-50999888-1',
  },
  {
    id: 'v10', name: 'Julio Chávez', category: 'Elenco', contact: 'Rep: Carolina Monti',
    email: 'carolina.monti@talent.com.ar', phone: '+54 11 4999-3300', company: 'Independiente',
    paymentTerms: '4 pagos según rodaje', status: 'Activo', projectId: 'p1',
    notes: 'Protagonista. Disponibilidad confirmada marzo-junio.', cuit: '20-17654321-9',
  },
  {
    id: 'v11', name: 'Mondo Música', category: 'Música', contact: 'Ale Sergi',
    email: 'contacto@mondomusica.com', phone: '+54 11 5222-1100', company: 'Mondo Música',
    paymentTerms: '50% inicio, 50% master', status: 'Pendiente', projectId: 'p1',
    notes: 'Composición original + licencia sincronización.', cuit: '30-71444555-6',
  },
  {
    id: 'v12', name: 'Mapfre Seguros', category: 'Seguros', contact: 'Carlos Ramírez',
    email: 'carlos.r@mapfre.com.ar', phone: '+54 11 4111-5500', company: 'Mapfre Argentina',
    paymentTerms: '30 días factura', status: 'Inactivo', projectId: 'p2',
    notes: 'Cotización para documental Tierra Roja. En evaluación.', cuit: '30-50111222-3',
  },
];

// --- ALERTAS ---
export const alerts: Alert[] = [
  { id: 'a1', type: 'excedido', title: 'Elenco secundarios excedido', description: 'Gasto real + comprometido supera presupuesto en $20.000', date: '2026-04-03', severity: 'alta' },
  { id: 'a2', type: 'excedido', title: 'Extras sobre presupuesto', description: 'Jornadas extra no previstas. Excedido en $10.000', date: '2026-04-02', severity: 'media' },
  { id: 'a3', type: 'excedido', title: 'Escenografía en rojo', description: 'Materiales adicionales. Exceso de $20.000', date: '2026-04-01', severity: 'alta' },
  { id: 'a4', type: 'pago', title: 'Pago Cámara Lúcida', description: 'Anticipo 50% cámaras — $125.000 — vence 07/04', date: '2026-04-07', severity: 'alta' },
  { id: 'a5', type: 'pago', title: 'Pago catering semanal', description: 'Del Plata Catering — $35.000 — vence 06/04', date: '2026-04-06', severity: 'media' },
  { id: 'a6', type: 'pago', title: 'Factura transporte', description: 'Transporte Austral — $22.000 — vence 10/04', date: '2026-04-10', severity: 'baja' },
  { id: 'a7', type: 'jornada', title: 'Rodaje Ext. Tigre', description: 'Jornada exterior Tigre — 08/04 — 55 personas', date: '2026-04-08', severity: 'media' },
  { id: 'a8', type: 'jornada', title: 'Rodaje Int. Estudio Paraná', description: 'Escenas 14-18 interior — 10/04 — 40 personas', date: '2026-04-10', severity: 'baja' },
  { id: 'a9', type: 'jornada', title: 'Rodaje nocturno San Telmo', description: 'Escenas 22-25 noche — 12/04 — 65 personas — requiere permiso nocturno', date: '2026-04-12', severity: 'alta' },
];

// --- HELPERS ---
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getBudgetSummary(projectId: string) {
  const items = budgetItems.filter(b => b.projectId === projectId);
  const estimated = items.reduce((sum, b) => sum + b.estimated, 0);
  const actual = items.reduce((sum, b) => sum + b.actual, 0);
  const committed = items.reduce((sum, b) => sum + b.committed, 0);
  const available = estimated - actual - committed;
  const pendingPayments = alerts.filter(a => a.type === 'pago').length;
  const activeProviders = providers.filter(p => p.status === 'Activo' && p.projectId === projectId).length;

  return { estimated, actual, committed, available, pendingPayments, activeProviders };
}

export function getBudgetByCategory(projectId: string) {
  const items = budgetItems.filter(b => b.projectId === projectId);
  const categories = [...new Set(items.map(b => b.category))];

  return categories.map(cat => {
    const catItems = items.filter(b => b.category === cat);
    return {
      category: cat,
      estimated: catItems.reduce((s, b) => s + b.estimated, 0),
      actual: catItems.reduce((s, b) => s + b.actual, 0),
      committed: catItems.reduce((s, b) => s + b.committed, 0),
    };
  });
}
