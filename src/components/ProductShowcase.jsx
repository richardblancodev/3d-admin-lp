import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Layers,
  Package,
  Printer,
  Receipt,
  Sliders,
} from 'lucide-react';
import { APP_URL } from '../data/content';

export default function ProductShowcase({ lang, copy }) {
  const [activeTab, setActiveTab] = useState('quoter');
  const [quoteMode, setQuoteMode] = useState('batch'); // 'batch' | 'unit'
  const [adjustmentPct, setAdjustmentPct] = useState(0); // -40 to +20

  const isEs = lang === 'es';

  // Realistic sample batch: 20 multi-color keychains
  const qty = 20;
  const spool1Grams = 100; // PLA Matte White ($0.025/g)
  const spool2Grams = 100; // PLA Silk Orange ($0.032/g)
  const printHours = 4.5;
  const hardwareCost = 20 * 0.25; // 20x keyrings + magnets = $5.00
  const energyWearLabor = 4.5 * 0.65 + 2.5; // ~$5.43
  const baseTotalCost = Number(
    (spool1Grams * 0.025 + spool2Grams * 0.032 + hardwareCost + energyWearLabor).toFixed(2)
  ); // $16.13
  const suggestedPrice = 42.0;
  const finalPrice = Number((suggestedPrice * (1 + adjustmentPct / 100)).toFixed(2));
  const netProfit = Number((finalPrice - baseTotalCost).toFixed(2));
  const marginPct = baseTotalCost > 0 ? Math.round((netProfit / baseTotalCost) * 100) : 0;
  const isBelowCost = finalPrice < baseTotalCost;

  const displayCost = quoteMode === 'batch' ? baseTotalCost : Number((baseTotalCost / qty).toFixed(2));
  const displayPrice = quoteMode === 'batch' ? finalPrice : Number((finalPrice / qty).toFixed(2));
  const displayProfit = quoteMode === 'batch' ? netProfit : Number((netProfit / qty).toFixed(2));

  const tabIcons = {
    quoter: Sliders,
    inventory: Layers,
    orders: Printer,
    finance: FileSpreadsheet,
  };

  return (
    <section id="workflow" className="py-20 md:py-28 bg-white border-y border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#ebf3fa] text-[#005691] mb-4">
            {copy.showcase.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f2137] mb-4">
            {copy.showcase.title}
          </h2>
          <p className="text-base sm:text-lg text-[#4a5568] leading-relaxed">
            {copy.showcase.subtitle}
          </p>
        </div>

        {/* Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {copy.showcase.tabs.map((tab) => {
            const Icon = tabIcons[tab.id];
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#005691] text-white border-[#005691] shadow-sm'
                    : 'bg-[#f8fafc] text-[#4a5568] border-[#e2e8f0] hover:border-[#005691]/40 hover:text-[#0f2137]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* App Window Frame */}
        <div className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] shadow-xl shadow-[#0f2137]/5 overflow-hidden">
          {/* Fake Browser Top Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-[#e2e8f0]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#e2e8f0]" />
              <span className="w-3 h-3 rounded-full bg-[#e2e8f0]" />
              <span className="w-3 h-3 rounded-full bg-[#e2e8f0]" />
              <span className="ml-3 text-xs font-medium text-[#4a5568] bg-[#f8fafc] px-3 py-1 rounded-md border border-[#e2e8f0]">
                3d-admin-theta.vercel.app
              </span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#005691] bg-[#ebf3fa] px-2.5 py-1 rounded-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f37a1f]" />
              {activeTab === 'quoter'
                ? isEs
                  ? 'Simulador + Captura real'
                  : 'Interactive + Real screen'
                : isEs
                  ? 'Captura real de la app'
                  : 'Real app screenshot'}
            </span>
          </div>

          {/* Tab 1: Quoter */}
          {activeTab === 'quoter' && (
            <div className="p-5 sm:p-8 grid lg:grid-cols-12 gap-6 items-start">
              {/* Left Inputs */}
              <div className="lg:col-span-7 space-y-5">
                <div className="bg-white rounded-xl border border-[#e2e8f0] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-base font-bold text-[#0f2137]">
                        {isEs ? 'Lote: 20 Llaveros Multicolor + Argolla' : 'Batch: 20 Multi-color Keychains + Ring'}
                      </h3>
                      <p className="text-xs text-[#4a5568]">
                        {isEs ? 'Impresora: Bambu Lab A1 (4.5 h totales)' : 'Printer: Bambu Lab A1 (4.5 hrs total)'}
                      </p>
                    </div>
                    <div className="inline-flex rounded-lg bg-[#f8fafc] p-1 border border-[#e2e8f0]">
                      <button
                        type="button"
                        onClick={() => setQuoteMode('batch')}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                          quoteMode === 'batch'
                            ? 'bg-[#005691] text-white shadow-xs'
                            : 'text-[#4a5568] hover:text-[#0f2137]'
                        }`}
                      >
                        {isEs ? 'Por pedido completo' : 'Full batch'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuoteMode('unit')}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                          quoteMode === 'unit'
                            ? 'bg-[#005691] text-white shadow-xs'
                            : 'text-[#4a5568] hover:text-[#0f2137]'
                        }`}
                      >
                        {isEs ? 'Por pieza (÷20)' : 'Per piece (÷20)'}
                      </button>
                    </div>
                  </div>

                  {/* Multi-filament Spools */}
                  <div className="space-y-2.5 mb-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#4a5568]">
                      {isEs ? 'Bobinas seleccionadas (Multi-filamento)' : 'Selected Spools (Multi-filament)'}
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]">
                      <div className="flex items-center gap-3">
                        <span className="w-4 h-4 rounded-full bg-white border-2 border-[#cbd5e1]" />
                        <div>
                          <div className="text-sm font-semibold text-[#0f2137]">PLA Matte Blanco · eSUN</div>
                          <div className="text-xs text-[#4a5568]">
                            {isEs ? 'Stock: 740 g disponibles · $0.025/g' : 'Stock: 740 g available · $0.025/g'}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-[#0f2137]">
                        {quoteMode === 'batch' ? '100 g' : '5 g'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]">
                      <div className="flex items-center gap-3">
                        <span className="w-4 h-4 rounded-full bg-[#f37a1f]" />
                        <div>
                          <div className="text-sm font-semibold text-[#0f2137]">PLA Silk Naranja · Polymaker</div>
                          <div className="text-xs text-[#4a5568]">
                            {isEs ? 'Stock: 520 g disponibles · $0.032/g' : 'Stock: 520 g available · $0.032/g'}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-[#0f2137]">
                        {quoteMode === 'batch' ? '100 g' : '5 g'}
                      </span>
                    </div>
                  </div>

                  {/* Hardware BOM */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#4a5568]">
                      {isEs ? 'Insumos y accesorios (BOM)' : 'Hardware & Supplies (BOM)'}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#ebf3fa]/60 border border-[#005691]/15">
                        <span className="text-xs font-semibold text-[#0f2137]">
                          {isEs ? 'Argolla llavero 25mm' : '25mm Keyring'}
                        </span>
                        <span className="text-xs font-bold text-[#005691]">
                          {quoteMode === 'batch' ? '20 uds' : '1 ud'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#ebf3fa]/60 border border-[#005691]/15">
                        <span className="text-xs font-semibold text-[#0f2137]">
                          {isEs ? 'Imán neodimio 6×2mm' : '6×2mm Magnet'}
                        </span>
                        <span className="text-xs font-bold text-[#005691]">
                          {quoteMode === 'batch' ? '20 uds' : '1 ud'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Live Margin & Price Override */}
              <div className="lg:col-span-5 bg-white rounded-xl border border-[#e2e8f0] p-5 space-y-5">
                <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-3">
                  <span className="text-sm font-bold text-[#0f2137]">
                    {isEs ? 'Ajuste manual y margen en vivo' : 'Manual Override & Live Margin'}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#f8fafc] border border-[#e2e8f0] text-[#4a5568]">
                    {quoteMode === 'batch' ? (isEs ? 'Total pedido' : 'Order total') : (isEs ? 'Por unidad' : 'Per unit')}
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-[#4a5568]">
                      {isEs ? 'Ajuste sobre precio sugerido ($42.00)' : 'Adjustment on suggested ($42.00)'}
                    </span>
                    <span className={adjustmentPct < 0 ? 'text-[#f37a1f]' : 'text-[#005691]'}>
                      {adjustmentPct > 0 ? `+${adjustmentPct}%` : `${adjustmentPct}%`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-70"
                    max="30"
                    step="5"
                    value={adjustmentPct}
                    onChange={(e) => setAdjustmentPct(Number(e.target.value))}
                    className="w-full accent-[#005691] cursor-pointer"
                    aria-label={isEs ? 'Ajuste de precio porcentual' : 'Percentage price override'}
                  />
                  <div className="flex justify-between text-[11px] text-[#4a5568] mt-1">
                    <span>-70%</span>
                    <span>0% ({isEs ? 'Sugerido' : 'Suggested'})</span>
                    <span>+30%</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]">
                    <div className="text-[11px] text-[#4a5568]">{isEs ? 'Costo real' : 'Real cost'}</div>
                    <div className="text-lg font-bold text-[#0f2137]">${displayCost.toFixed(2)}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#ebf3fa] border border-[#005691]/20">
                    <div className="text-[11px] text-[#005691] font-semibold">
                      {isEs ? 'Precio final' : 'Final price'}
                    </div>
                    <div className="text-lg font-extrabold text-[#005691]">${displayPrice.toFixed(2)}</div>
                  </div>
                </div>

                <div
                  className={`p-3.5 rounded-lg border flex items-center justify-between ${
                    isBelowCost
                      ? 'bg-[#fff7ed] border-[#f37a1f] text-[#9a3412]'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {isBelowCost ? (
                      <AlertTriangle className="w-4 h-4 text-[#f37a1f] shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    <div>
                      <div className="text-xs font-bold">
                        {isBelowCost
                          ? isEs
                            ? 'Alerta: Cotizando por debajo del costo'
                            : 'Warning: Quoting below cost'
                          : isEs
                            ? 'Ganancia neta estimada'
                            : 'Estimated net profit'}
                      </div>
                      <div className="text-[11px] opacity-85">
                        {isEs ? `Margen sobre costo: ${marginPct}%` : `Markup on cost: ${marginPct}%`}
                      </div>
                    </div>
                  </div>
                  <span className="text-base font-extrabold">${displayProfit.toFixed(2)}</span>
                </div>

                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#005691] hover:bg-[#004475] text-white text-sm font-semibold transition-colors"
                >
                  {isEs ? 'Convertir en pedido' : 'Convert to Order'}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

          {/* Tab 2: Inventory & BOM */}
          {activeTab === 'inventory' && (
            <div className="p-5 sm:p-8 space-y-6">
              <div className="rounded-xl overflow-hidden border border-[#e2e8f0] bg-white shadow-sm">
                <img
                  src={
                    isEs
                      ? '/capturas/desktop-es/02-inventario-filamentos.png'
                      : '/capturas/desktop-en/03-inventory.png'
                  }
                  alt={isEs ? 'Inventario de bobinas en 3D Admin' : 'Spool inventory in 3D Admin'}
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-[#e2e8f0] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-[#0f2137]">
                      {isEs ? 'Bobinas de filamento' : 'Filament Spools'}
                    </h3>
                    <span className="text-xs font-semibold text-[#005691] bg-[#ebf3fa] px-2.5 py-1 rounded-md">
                      {isEs ? 'Descuento automático' : 'Auto-deducted'}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: 'PLA Matte Blanco · eSUN', left: '740 g / 1,000 g', pct: 74, color: 'bg-[#005691]' },
                      { name: 'PLA Silk Naranja · Polymaker', left: '520 g / 1,000 g', pct: 52, color: 'bg-[#f37a1f]' },
                      { name: 'PETG Negro · Bambu Lab', left: '140 g / 1,000 g', pct: 14, color: 'bg-[#f37a1f]', low: true },
                    ].map((s) => (
                      <div key={s.name} className="p-3 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]">
                        <div className="flex justify-between text-xs font-semibold mb-1.5">
                          <span className="text-[#0f2137]">{s.name}</span>
                          <span className={s.low ? 'text-[#f37a1f]' : 'text-[#4a5568]'}>{s.left}</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-[#e2e8f0] overflow-hidden">
                          <div className={`h-full rounded-full ${s.color}`} style={{ width: `${s.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#e2e8f0] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-[#0f2137]">
                      {isEs ? 'Insumos y accesorios (BOM)' : 'Hardware & Supplies (BOM)'}
                    </h3>
                    <span className="text-xs font-semibold text-[#4a5568]">
                      {isEs ? 'Stock mínimo vigilado' : 'Min stock alerts'}
                    </span>
                  </div>
                  <div className="divide-y divide-[#e2e8f0]">
                    {[
                      { item: isEs ? 'Argolla llavero 25mm' : '25mm Keyring', stock: '180 uds', cost: '$0.12' },
                      { item: isEs ? 'Imán neodimio 6×2mm' : '6×2mm Neodymium Magnet', stock: '420 uds', cost: '$0.13' },
                      { item: isEs ? 'Caja kraft 10×10cm' : '10×10cm Kraft Box', stock: '18 uds', cost: '$0.45', warn: true },
                      { item: isEs ? 'Inserto roscado M3' : 'M3 Heat-Set Insert', stock: '250 uds', cost: '$0.08' },
                    ].map((row) => (
                      <div key={row.item} className="py-2.5 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <Package className="w-3.5 h-3.5 text-[#005691]" />
                          <span className="font-semibold text-[#0f2137]">{row.item}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-[#4a5568]">{row.cost}/ud</span>
                          <span
                            className={`font-bold px-2 py-0.5 rounded ${
                              row.warn ? 'bg-[#fff7ed] text-[#f37a1f]' : 'bg-[#f8fafc] text-[#0f2137]'
                            }`}
                          >
                            {row.stock}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Orders & Production */}
          {activeTab === 'orders' && (
            <div className="p-5 sm:p-8 space-y-6">
              <div className="w-full sm:w-[60%] mx-auto rounded-xl overflow-hidden border border-[#e2e8f0] bg-white shadow-sm">
                <img
                  src={
                    isEs
                      ? '/capturas/desktop-es/06-pedidos-lista.png'
                      : '/capturas/desktop-en/02-orders.png'
                  }
                  alt={isEs ? 'Lista de pedidos y producción en 3D Admin' : 'Orders and production in 3D Admin'}
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    status: isEs ? 'Pendiente' : 'Pending',
                    badge: 'bg-slate-100 text-slate-700',
                    order: '#ORD-1048',
                    title: isEs ? '15 Soportes Control PS5' : '15 PS5 Controller Stands',
                    note: isEs ? 'Editable antes de imprimir' : 'Editable before printing',
                  },
                  {
                    status: isEs ? 'En impresión' : 'Printing',
                    badge: 'bg-[#ebf3fa] text-[#005691]',
                    order: '#ORD-1047',
                    title: isEs ? '20 Llaveros Multicolor' : '20 Multi-color Keychains',
                    note: isEs ? 'Stock de bobinas e insumos descontado' : 'Spools & BOM deducted',
                  },
                  {
                    status: isEs ? 'Post-procesamiento' : 'Post-processing',
                    badge: 'bg-[#fff7ed] text-[#f37a1f]',
                    order: '#ORD-1045',
                    title: isEs ? '4 Carcasas Raspberry Pi' : '4 Raspberry Pi Cases',
                    note: isEs ? 'Instalando insertos M3' : 'Installing M3 inserts',
                  },
                  {
                    status: isEs ? 'Entregado' : 'Delivered',
                    badge: 'bg-emerald-50 text-emerald-700',
                    order: '#ORD-1042',
                    title: isEs ? '30 Macetas Geométricas' : '30 Geometric Planters',
                    note: isEs ? 'Pagado 100% · Margen 64%' : 'Paid 100% · 64% Margin',
                  },
                ].map((col) => (
                  <div key={col.order} className="bg-white rounded-xl border border-[#e2e8f0] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${col.badge}`}>
                        {col.status}
                      </span>
                      <span className="text-xs font-mono text-[#4a5568]">{col.order}</span>
                    </div>
                    <div className="text-sm font-bold text-[#0f2137]">{col.title}</div>
                    <div className="text-xs text-[#4a5568] pt-2 border-t border-[#e2e8f0]">{col.note}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Payments & Excel */}
          {activeTab === 'finance' && (
            <div className="p-5 sm:p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-xl overflow-hidden border border-[#e2e8f0] bg-white shadow-sm">
                  <img
                    src={
                      isEs
                        ? '/capturas/desktop-es/08-pagos.png'
                        : '/capturas/desktop-en/04-settings-currency.png'
                    }
                    alt={isEs ? 'Control de pagos y abonos en 3D Admin' : 'Payments and currency settings in 3D Admin'}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-xl overflow-hidden border border-[#e2e8f0] bg-white shadow-sm">
                  <img
                    src={
                      isEs
                        ? '/capturas/desktop-es/12-reportes.png'
                        : '/capturas/desktop-en/07-calculator-override.png'
                    }
                    alt={isEs ? 'Reportes y exportación Excel en 3D Admin' : 'Reports and price override in 3D Admin'}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-[#e2e8f0] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Receipt className="w-4 h-4 text-[#005691]" />
                      <h3 className="text-sm font-bold text-[#0f2137]">
                        {isEs ? 'Pagos, abonos y cuentas de cobro' : 'Deposits, Balances & PDF Statements'}
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between p-3 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]">
                      <div>
                        <div className="font-bold text-[#0f2137]">#ORD-1047 · Estudio Norte</div>
                        <div className="text-[#4a5568]">{isEs ? 'Abono 50% recibido' : '50% deposit received'}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-emerald-700">+$21.00</div>
                        <div className="text-[#f37a1f] font-semibold">
                          {isEs ? 'Saldo: $21.00' : 'Balance: $21.00'}
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]">
                      <div>
                        <div className="font-bold text-[#0f2137]">#ORD-1042 · Tienda Botánica</div>
                        <div className="text-[#4a5568]">{isEs ? 'Cuenta de cobro PDF emitida' : 'PDF statement issued'}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-[#005691]">$185.00</div>
                        <div className="text-emerald-700 font-semibold">{isEs ? 'Pagado' : 'Paid'}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#e2e8f0] p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-[#005691]" />
                    <h3 className="text-sm font-bold text-[#0f2137]">
                      {isEs ? 'Libro contable exportable (.xlsx)' : 'Exportable Accounting Workbook (.xlsx)'}
                    </h3>
                  </div>
                  <p className="text-xs text-[#4a5568] leading-relaxed">
                    {isEs
                      ? 'Descarga un archivo Excel listo para tu contador con 8 hojas estructuradas:'
                      : 'Download an accountant-ready Excel workbook with 8 structured sheets:'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(isEs
                      ? ['Resumen', 'Pedidos', 'Filamentos/pedido', 'Insumos/pedido', 'Pagos', 'Devoluciones', 'Inventario', 'Configuración']
                      : ['Summary', 'Orders', 'Spools/order', 'BOM/order', 'Payments', 'Refunds', 'Inventory', 'Settings']
                    ).map((sheet) => (
                      <span
                        key={sheet}
                        className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#ebf3fa] text-[#005691] border border-[#005691]/15"
                      >
                        {sheet}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
