export const APP_URL = 'https://3d-admin-theta.vercel.app/';
export const SUPPORT_EMAIL = 'support3dadmin@gmail.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/3dadmin_/';
export const INSTAGRAM_HANDLE = '@3dadmin_';

export const COUNTRY_PRESETS = [
  { id: 'co', flag: '🇨🇴', name: { es: 'Colombia', en: 'Colombia' }, currency: 'COP', symbol: '$', taxLabel: 'IVA', taxRate: 19, samplePrice: '$124.900' },
  { id: 'mx', flag: '🇲🇽', name: { es: 'México', en: 'Mexico' }, currency: 'MXN', symbol: '$', taxLabel: 'IVA', taxRate: 16, samplePrice: '$580.00' },
  { id: 'pe', flag: '🇵🇪', name: { es: 'Perú', en: 'Peru' }, currency: 'PEN', symbol: 'S/', taxLabel: 'IGV', taxRate: 18, samplePrice: 'S/ 118.00' },
  { id: 'ar', flag: '🇦🇷', name: { es: 'Argentina', en: 'Argentina' }, currency: 'ARS', symbol: '$', taxLabel: 'IVA', taxRate: 21, samplePrice: '$34.500' },
  { id: 'cl', flag: '🇨🇱', name: { es: 'Chile', en: 'Chile' }, currency: 'CLP', symbol: '$', taxLabel: 'IVA', taxRate: 19, samplePrice: '$29.990' },
  { id: 'ec', flag: '🇪🇨', name: { es: 'Ecuador', en: 'Ecuador' }, currency: 'USD', symbol: '$', taxLabel: 'IVA', taxRate: 15, samplePrice: '$34.50' },
  { id: 've', flag: '🇻🇪', name: { es: 'Venezuela', en: 'Venezuela' }, currency: 'USD/VES', symbol: '$', taxLabel: 'IVA', taxRate: 16, samplePrice: '$34.80' },
  { id: 'es', flag: '🇪🇸', name: { es: 'España', en: 'Spain' }, currency: 'EUR', symbol: '€', taxLabel: 'IVA', taxRate: 21, samplePrice: '€32,40' },
  { id: 'us', flag: '🇺🇸', name: { es: 'Estados Unidos', en: 'United States' }, currency: 'USD', symbol: '$', taxLabel: 'Sales Tax', taxRate: 8.25, samplePrice: '$32.48' },
  { id: 'ca', flag: '🇨🇦', name: { es: 'Canadá', en: 'Canada' }, currency: 'CAD', symbol: 'CA$', taxLabel: 'GST/HST', taxRate: 13, samplePrice: 'CA$44.20' },
  { id: 'gb', flag: '🇬🇧', name: { es: 'Reino Unido', en: 'United Kingdom' }, currency: 'GBP', symbol: '£', taxLabel: 'VAT', taxRate: 20, samplePrice: '£28.80' },
];

export const CONTENT = {
  es: {
    nav: {
      features: 'Funcionalidades',
      workflow: 'Cómo funciona',
      global: 'Países e impuestos',
      pricing: 'Precios',
      roadmap: 'Próximamente',
      contact: 'Contacto',
      signIn: 'Iniciar sesión',
      cta: 'Probar ahora',
    },
    hero: {
      badge: 'Software de gestión para talleres de impresión 3D',
      h1: 'Cotiza con precisión, controla tus bobinas e insumos y conoce tu ganancia real en cada pedido.',
      subtitle:
        'Deja atrás las hojas de cálculo y las cuentas a mano. 3D Admin centraliza tu cotizador multi-filamento, inventario de accesorios, producción, cobros y reportes en Excel en una sola plataforma.',
      primaryCta: 'Comenzar ahora',
      secondaryCta: 'Iniciar sesión',
      trustNote: 'Diseñado para talleres de 1 a 20+ impresoras · Vendedores en Etsy, Shopify y MercadoLibre',
    },
    marketsStrip: {
      label: 'SOPORTE NATIVO EN MONEDA E IMPUESTOS PARA',
    },
    problemSolution: {
      eyebrow: 'Del slicer al pedido sin calculadora',
      title: '¿Sigues dividiendo gramos a mano antes de cotizar?',
      body: 'Cuando un cliente pide 20 llaveros multicolor con argollas e imanes, calcular por separado filamento, tiempo, energía e insumos hace fácil equivocarse y perder margen. Con 3D Admin ingresas los totales tal como salen de tu slicer, seleccionas tus bobinas e insumos reales y conviertes la cotización en pedido en un clic.',
      beforeTitle: 'Antes: Hojas de cálculo rotas',
      beforePoints: [
        'Dividir gramos y horas manualmente por cada pieza',
        'Olvidar argollas, imanes, cajas o desgaste de boquilla',
        'No saber cuánto margen real queda tras dar un descuento',
      ],
      afterTitle: 'Con 3D Admin: Fuente única de verdad',
      afterPoints: [
        'Modo por pedido completo o por pieza con conversión automática',
        'Descuento automático de bobinas e insumos al iniciar impresión',
        'Ganancia neta, margen real y alerta de bajo costo en vivo',
      ],
    },
    showcase: {
      eyebrow: 'Plataforma en acción',
      title: 'Todo el flujo de tu taller, conectado en tiempo real',
      subtitle:
        'Explora cómo cada módulo de 3D Admin se sincroniza automáticamente desde la cotización inicial hasta el cierre contable en Excel.',
      tabs: [
        { id: 'quoter', label: 'Cotizador Multi-filamento' },
        { id: 'inventory', label: 'Inventario & BOM' },
        { id: 'orders', label: 'Pedidos & Producción' },
        { id: 'finance', label: 'Finanzas & Excel' },
      ],
    },
    benefits: {
      eyebrow: 'Funcionalidades 100% disponibles hoy',
      title: 'Control total de costos, stock y rentabilidad',
      cards: [
        {
          id: 'multifilament',
          title: 'Multi-filamento e Insumos (BOM)',
          description:
            'Combina varias bobinas con distinto costo por gramo y suma imanes, tornillos, argollas o empaques. Al iniciar la impresión, todo se descuenta automáticamente del stock.',
          tag: 'Stock inteligente',
        },
        {
          id: 'batch',
          title: 'Cálculo por Pedido o por Pieza',
          description:
            'Ingresa directamente los gramos y horas totales del slicer. 3D Admin calcula el costo unitario y total sin errores de redondeo, incluyendo kWh, desgaste y post-procesado.',
          tag: 'Cero calculadora',
        },
        {
          id: 'margin',
          title: 'Ajuste Manual con Margen Real',
          description:
            '¿Necesitas dar un descuento o ajustar el precio final? Modifica el valor en monto o porcentaje y mira al instante tu ganancia neta, margen real y alertas bajo costo.',
          tag: 'Rentabilidad en vivo',
        },
        {
          id: 'finance',
          title: 'Finanzas y Reportes en Excel',
          description:
            'Controla abonos parciales, saldos pendientes, devoluciones, cuentas de cobro en PDF y descarga informes contables completos en .xlsx con hojas separadas.',
          tag: 'Contabilidad lista',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Infraestructura completa para tu print farm',
      title: 'Mucho más que una calculadora de filamento',
      items: [
        { title: 'Flujo de producción completo', desc: 'Pendiente → En impresión → Post-procesamiento → Entregado (y Cancelado con recuperación de stock).' },
        { title: 'Catálogo e impresoras', desc: 'Plantillas de productos reutilizables y perfiles por impresora con potencia (W) y desgaste/hora.' },
        { title: 'Clientes y proveedores', desc: 'Directorio completo con autorización de datos, cliente ocasional y trazabilidad de compras.' },
        { title: 'Multi-empresa y roles', desc: 'Aislamiento de datos por taller, invitación de operarios o administradores y panel multi-taller.' },
      ],
    },
    global: {
      eyebrow: 'Listo para vender local o internacionalmente',
      title: 'Adaptado a tu país, moneda e impuestos',
      body: 'Configura tu taller en segundos con presets para Colombia, México, Perú, Argentina, Chile, Ecuador, Venezuela, España, Estados Unidos, Canadá y Reino Unido. Soporta COP, MXN, PEN, ARS, CLP, VES, EUR, USD, CAD y GBP, con etiqueta de impuesto personalizable e interfaz en Español e Inglés.',
      presetLabel: 'Selecciona un país para previsualizar el preset:',
      taxRateLabel: 'Impuesto por defecto',
      currencyLabel: 'Moneda',
      sampleQuoteLabel: 'Ejemplo en cotización PDF',
    },
    roadmap: {
      eyebrow: 'Roadmap',
      title: 'Próximamente en 3D Admin',
      subtitle: 'Seguimos construyendo automatizaciones para que imprimas más y administres menos.',
      badge: 'Próximamente',
      items: [
        {
          title: 'Lector automático de .gcode y .3mf',
          desc: 'Sube el archivo del slicer y precarga automáticamente gramos por color, tiempos de impresión y cambios de filamento.',
        },
        {
          title: 'Portal del cliente para aprobar cotizaciones',
          desc: 'Enlace compartible para que tu cliente revise su cotización, la apruebe en un clic y siga el estado en vivo.',
        },
        {
          title: 'Conexión con tiendas web',
          desc: 'Sincronización de catálogo y recepción automática de pedidos desde Shopify, WooCommerce, Etsy y webs propias.',
        },
        {
          title: 'Mantenimiento preventivo de impresoras',
          desc: 'Alertas automáticas por horas acumuladas de impresión para cambio de boquilla, lubricación y calibración.',
        },
        {
          title: 'Notificaciones por WhatsApp y Email',
          desc: 'Avisos automáticos al cliente cuando su pedido pasa a producción o está listo, y alertas de stock bajo.',
        },
        {
          title: 'Etiquetas QR / código de barras para bobinas',
          desc: 'Escaneo rápido desde el celular para asignar bobinas o consultar gramos disponibles al instante.',
        },
      ],
    },
    finalCta: {
      title: 'Lleva tu taller de impresión 3D como un negocio profesional',
      subtitle: 'Empieza hoy con tus bobinas, impresoras y cotizaciones reales en un solo lugar.',
      button: 'Entrar a 3D Admin',
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Respuestas claras sobre 3D Admin',
      subtitle: 'Todo lo que necesitas saber sobre costeo multi-filamento, inventario, monedas y activación.',
      items: [
        {
          q: '¿Cómo calcular el precio de una impresión 3D con varios filamentos e insumos?',
          a: 'En 3D Admin ingresas los gramos y horas totales directamente desde tu slicer en modo por pedido completo o por pieza, combinas dos o más bobinas con distinto costo por gramo, sumas energía eléctrica (kWh), desgaste de impresora, mano de obra e insumos como imanes o argollas, y ves el costo real y margen neto en vivo.',
        },
        {
          q: '¿Cómo controla 3D Admin el inventario de bobinas y accesorios?',
          a: 'Al convertir una cotización en pedido y pasarla a producción (En impresión), 3D Admin descuenta automáticamente los gramos usados de cada bobina y las unidades de cada insumo (BOM). Si un pedido se cancela, permite recuperar el stock.',
        },
        {
          q: '¿Qué países, monedas e impuestos soporta 3D Admin?',
          a: 'Incluye presets listos para Colombia (COP, IVA), México (MXN, IVA), Perú (PEN, IGV), Argentina (ARS, IVA), Chile (CLP, IVA), Ecuador (USD, IVA), Venezuela (USD/VES, IVA), España (EUR, IVA), Estados Unidos (USD, Sales Tax), Canadá (CAD, GST/HST) y Reino Unido (GBP, VAT), con interfaz bilingüe en Español e Inglés.',
        },
        {
          q: '¿Cómo se activa mi taller después de pagar?',
          a: 'La activación es automática: tras pagar con Wompi o PayPal, se aprovisiona tu taller en segundos y recibes un correo de invitación para crear tu contraseña e ingresar directamente a https://3d-admin-theta.vercel.app/.',
        },
        {
          q: '¿Qué diferencia hay entre los planes Mensual, Anual y Licencia Única Fundadores?',
          a: 'Los planes Mensual y Anual dan acceso completo durante el periodo contratado (con 20% de descuento en el anual). La Licencia Única Fundadores es un pago único exclusivo para los primeros 20 talleres y nunca vence.',
        },
      ],
    },
    support: {
      eyebrow: 'Soporte y atención al cliente',
      title: 'Contáctanos o radica una PQRS',
      subtitle:
        '¿Tienes dudas antes de suscribirte o necesitas radicar una Petición, Queja, Reclamo o Sugerencia? Escríbenos directamente a nuestro canal oficial.',
      tabs: {
        contact: 'Contáctanos',
        pqrs: 'Formulario PQRS',
      },
      fields: {
        name: 'Nombre completo',
        namePlaceholder: 'Ej. Laura Gómez',
        email: 'Correo electrónico',
        emailPlaceholder: 'tu@correo.com',
        workshop: 'Taller o empresa (opcional)',
        workshopPlaceholder: 'Ej. Impresiones 3D Norte',
        phone: 'Teléfono / WhatsApp (opcional)',
        phonePlaceholder: '+57 300 000 0000',
        pqrsType: 'Tipo de solicitud (PQRS)',
        pqrsTypes: ['Petición', 'Queja', 'Reclamo', 'Sugerencia'],
        reference: 'Referencia de pago o cuenta (opcional)',
        referencePlaceholder: 'Ej. Comprobante Wompi / Paddle',
        subject: 'Asunto',
        subjectPlaceholder: '¿En qué podemos ayudarte?',
        message: 'Mensaje / Descripción detallada',
        messagePlaceholder: 'Cuéntanos los detalles de tu consulta o solicitud...',
      },
      submitContact: 'Enviar mensaje',
      submitPqrs: 'Radicar PQRS',
      sending: 'Enviando...',
      successTitle: '¡Solicitud enviada!',
      successBody:
        'Tu mensaje fue enviado a support3dadmin@gmail.com. Te responderemos lo antes posible.',
      sendAnother: 'Enviar otra solicitud',
      directEmailLabel: 'Correo directo de soporte:',
    },
    pricing: {
      eyebrow: 'Planes y precios',
      title: 'Precios pensados para tu taller, estés donde estés',
      subtitle:
        'Precios y métodos de pago adaptados automáticamente a tu país. Todos los planes incluyen acceso completo sin límites de cotizaciones.',
      regions: {
        co: 'Colombia (COP)',
        latam: 'LATAM (USD)',
        global: 'España, USA, Canadá & UK',
      },
      regionNote: {
        co: 'Pagos locales en Colombia con Wompi: PSE, Nequi, Bancolombia y tarjetas en pesos colombianos.',
        latam: 'Resto de Latinoamérica: pagos en dólares (USD) con tarjeta internacional, Apple Pay y PayPal.',
        global: 'España, Estados Unidos, Canadá y Reino Unido: pagos con tarjeta internacional, Apple Pay y PayPal.',
      },
      plans: [
        {
          id: 'monthly',
          name: 'Mensual · Pro Taller',
          badge: null,
          price: { co: '$70.000', latam: '$20', global: '$30' },
          period: { co: 'COP / mes', latam: 'USD / mes', global: 'USD / mes' },
          description: 'Ideal para talleres en crecimiento que quieren control total mes a mes.',
          features: [
            'Cotizador multi-filamento e insumos (BOM)',
            'Inventario de bobinas con descuento automático',
            'Pedidos, pagos, abonos y PDFs de cobro',
            'Exportación contable a Excel (.xlsx) y equipo',
          ],
          cta: 'Elegir Mensual',
          envKey: { co: 'VITE_CHECKOUT_CO_MONTHLY_URL', latam: 'VITE_CHECKOUT_LATAM_MONTHLY_URL', global: 'VITE_CHECKOUT_GLOBAL_MONTHLY_URL' },
        },
        {
          id: 'annual',
          name: 'Anual · 20% de descuento',
          badge: 'Más popular',
          price: { co: '$672.000', latam: '$192', global: '$290' },
          period: { co: 'COP / año', latam: 'USD / año', global: 'USD / año' },
          description: 'Todo el poder de Pro Taller con el 20% de descuento ya aplicado.',
          features: [
            'Todo lo incluido en el plan Mensual',
            'Ahorro del 20% frente al pago mensual',
            'Soporte prioritario y acceso anticipado a novedades',
            'Multi-empresa y roles de equipo incluidos',
          ],
          cta: 'Elegir Anual',
          envKey: { co: 'VITE_CHECKOUT_CO_ANNUAL_URL', latam: 'VITE_CHECKOUT_LATAM_ANNUAL_URL', global: 'VITE_CHECKOUT_GLOBAL_ANNUAL_URL' },
        },
        {
          id: 'lifetime',
          name: 'Licencia Única · Fundadores',
          badge: 'Primeros 20 talleres',
          price: { co: '$1.186.500', latam: '$339', global: '$399' },
          period: { co: 'COP · pago único', latam: 'USD · pago único', global: 'USD · pago único' },
          description: 'Licencia indefinida exclusiva para los primeros 20 talleres fundadores.',
          features: [
            'Acceso indefinido sin mensualidades',
            'Válido únicamente para los primeros 20 talleres',
            'Onboarding asistido para importar tus bobinas',
            'Ideal para talleres establecidos y print farms',
          ],
          cta: 'Obtener Licencia Única',
          envKey: { co: 'VITE_CHECKOUT_CO_LIFETIME_URL', latam: 'VITE_CHECKOUT_LATAM_LIFETIME_URL', global: 'VITE_CHECKOUT_GLOBAL_LIFETIME_URL' },
        },
      ],
      previewNotice: 'Precios referenciales de lanzamiento — enlaces configurables vía variables de entorno.',
    },
    thankYou: {
      badge: 'Pago recibido',
      title: '¡Gracias por unirte a 3D Admin!',
      subtitle:
        'Estamos preparando tu taller. Revisa tu correo electrónico en los próximos minutos para activar tu acceso mediante el enlace de invitación.',
      stepsTitle: '¿Qué sigue ahora?',
      steps: [
        'Revisa tu bandeja de entrada (y carpeta de spam) con el correo de invitación a 3D Admin.',
        'Crea tu contraseña e inicia sesión en 3D Admin.',
        'Configura tu país, moneda e impuestos en segundos y carga tus primeras bobinas.',
      ],
      openApp: 'Ir a 3D Admin',
      backHome: 'Volver a la landing',
    },
    footer: {
      tagline: 'Gestión integral, costeo multi-filamento, inventario BOM y finanzas para talleres de impresión 3D.',
      product: 'Producto',
      markets: 'Mercados',
      access: 'Acceso',
      openApp: 'Abrir aplicación',
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    nav: {
      features: 'Features',
      workflow: 'Workflow',
      global: 'Global & Taxes',
      pricing: 'Pricing',
      roadmap: 'Roadmap',
      contact: 'Contact',
      signIn: 'Sign In',
      cta: 'Get Started',
    },
    hero: {
      badge: '3D Printing Workshop Management Software',
      h1: 'Quote accurately, track every spool and hardware supply, and know your real profit on every order.',
      subtitle:
        'Leave messy spreadsheets behind. 3D Admin unifies multi-filament costing, hardware/BOM inventory, production tracking, payments, and Excel reporting in one clean workspace.',
      primaryCta: 'Get Started',
      secondaryCta: 'Sign In',
      trustNote: 'Built for 1 to 20+ printer workshops · Etsy, Shopify & MercadoLibre sellers',
    },
    marketsStrip: {
      label: 'NATIVE CURRENCY & TAX PRESETS FOR',
    },
    problemSolution: {
      eyebrow: 'From slicer to order without a calculator',
      title: 'Still dividing slicer totals with a calculator before quoting?',
      body: 'When a customer orders 20 multi-color keychains with rings and magnets, manually calculating filament, print time, electricity, and hardware leads to pricing mistakes. With 3D Admin, enter your batch totals straight from the slicer, pick exact spools and supplies from inventory, and convert your quote into an order in one click.',
      beforeTitle: 'Before: Fragile spreadsheets',
      beforePoints: [
        'Manually dividing grams and hours for every single part',
        'Forgetting keyrings, magnets, boxes, or nozzle wear',
        'Guessing your real net margin after giving a discount',
      ],
      afterTitle: 'With 3D Admin: Single source of truth',
      afterPoints: [
        'Full-batch or per-piece mode with automatic conversion',
        'Automatic spool & hardware deduction when printing starts',
        'Live net profit, real margin %, and below-cost alerts',
      ],
    },
    showcase: {
      eyebrow: 'Platform in action',
      title: 'Your entire workshop workflow, connected in real time',
      subtitle:
        'Explore how every 3D Admin module stays in sync—from initial multi-filament quote to multi-sheet Excel accounting.',
      tabs: [
        { id: 'quoter', label: 'Multi-Filament Quoter' },
        { id: 'inventory', label: 'Inventory & BOM' },
        { id: 'orders', label: 'Orders & Production' },
        { id: 'finance', label: 'Payments & Excel' },
      ],
    },
    benefits: {
      eyebrow: '100% available today',
      title: 'Full control over costs, stock, and profitability',
      cards: [
        {
          id: 'multifilament',
          title: 'Multi-Filament & Hardware BOM',
          description:
            'Combine multiple spools with different per-gram costs and add magnets, screws, keyrings, or packaging. Stock is automatically deducted when printing starts.',
          tag: 'Smart inventory',
        },
        {
          id: 'batch',
          title: 'Per-Order or Per-Piece Mode',
          description:
            'Enter full-batch slicer totals or per-unit values—3D Admin handles the math, kWh electricity, printer wear, labor, and exact inventory deduction without rounding errors.',
          tag: 'Zero manual math',
        },
        {
          id: 'margin',
          title: 'Manual Price Override & Live Margin',
          description:
            'Offer a discount or adjust the final price by fixed amount or percentage while seeing your net profit, actual margin, and below-cost warnings update in real time.',
          tag: 'Live margin',
        },
        {
          id: 'finance',
          title: 'Payments, PDF Quotes & Excel Export',
          description:
            'Track partial deposits, pending balances, and refunds, print clean PDF billing statements, and export multi-sheet .xlsx accounting workbooks.',
          tag: 'Accounting ready',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Complete print farm infrastructure',
      title: 'Far more than a filament cost calculator',
      items: [
        { title: 'End-to-end production flow', desc: 'Pending → Printing → Post-processing → Delivered (plus Cancelled with automatic stock recovery).' },
        { title: 'Catalog & printer profiles', desc: 'Reusable product templates and printer profiles tracking wattage (W) and hourly wear.' },
        { title: 'Customers & suppliers', desc: 'Client directory with data consent tracking, walk-in customer support, and purchase history.' },
        { title: 'Multi-company & team roles', desc: 'Strict workshop data isolation, operator/admin team invites, and multi-workshop management.' },
      ],
    },
    global: {
      eyebrow: 'Ready for local and cross-border sales',
      title: 'Built for workshops across the US, Canada, UK, Latin America & Spain',
      body: 'One-click country presets for USD, CAD, GBP, EUR, COP, MXN, PEN, ARS, CLP, and VES with customizable tax labels (Sales Tax, GST/HST, VAT, IVA, IGV) and instant EN / ES language switching.',
      presetLabel: 'Select a country to preview its preset:',
      taxRateLabel: 'Default tax',
      currencyLabel: 'Currency',
      sampleQuoteLabel: 'Sample PDF quote total',
    },
    roadmap: {
      eyebrow: 'Roadmap',
      title: 'Coming Soon to 3D Admin',
      subtitle: 'We keep shipping automations so you can spend more time printing and less time on admin.',
      badge: 'Coming Soon',
      items: [
        {
          title: 'Automatic .gcode & .3mf file parsing',
          desc: 'Upload your slicer file to auto-fill grams per color, print times, and filament swaps.',
        },
        {
          title: 'Customer quote approval portal',
          desc: 'Shareable link so clients can review their quote, approve in one click, and track print status live.',
        },
        {
          title: 'Storefront integrations',
          desc: 'Catalog sync and automatic order & quote intake from Shopify, WooCommerce, Etsy, and custom stores.',
        },
        {
          title: 'Preventive printer maintenance',
          desc: 'Automatic alerts by accumulated print hours for nozzle changes, lubrication, and calibration.',
        },
        {
          title: 'WhatsApp & Email notifications',
          desc: 'Automated client updates when orders enter production or finish, plus internal low-stock alerts.',
        },
        {
          title: 'QR / barcode spool labels',
          desc: 'Quick mobile scan to assign spools to quotes or check remaining grams on the shelf.',
        },
      ],
    },
    finalCta: {
      title: 'Run your 3D printing workshop like a professional business',
      subtitle: 'Start today with your real spools, printers, and quotes unified in one workspace.',
      button: 'Open 3D Admin',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'Clear answers about 3D Admin',
      subtitle: 'Everything you need to know about multi-filament costing, inventory, currencies, and activation.',
      items: [
        {
          q: 'How do I calculate 3D print pricing with multiple filaments and hardware?',
          a: 'In 3D Admin you enter total slicer grams and print hours in full-batch or per-piece mode, combine two or more spools with different per-gram costs, add electricity (kWh), printer wear, labor, and hardware BOM items like magnets or keyrings, and see your real cost and net margin live.',
        },
        {
          q: 'How does 3D Admin track spool and hardware inventory?',
          a: 'When you convert a quote into an order and move it into production (Printing), 3D Admin automatically deducts the exact grams from each spool and units from each hardware supply. If an order is cancelled, stock can be restored.',
        },
        {
          q: 'Which countries, currencies, and tax labels are supported?',
          a: '3D Admin ships with one-click presets for Colombia (COP, IVA), Mexico (MXN, IVA), Peru (PEN, IGV), Argentina (ARS, IVA), Chile (CLP, IVA), Ecuador (USD, IVA), Venezuela (USD/VES, IVA), Spain (EUR, IVA), United States (USD, Sales Tax), Canada (CAD, GST/HST), and the UK (GBP, VAT), with live EN / ES switching.',
        },
        {
          q: 'How is my workshop activated after payment?',
          a: 'Activation is automatic: right after paying via Wompi or PayPal, your workshop is provisioned in seconds and you receive an email invitation to set your password and sign in to https://3d-admin-theta.vercel.app/.',
        },
        {
          q: 'What is the difference between Monthly, Annual, and the Founding License?',
          a: 'Monthly and Annual plans provide full access during the billing period (with 20% savings on Annual). The Founding One-Time License is limited to the first 20 workshops and never expires.',
        },
      ],
    },
    support: {
      eyebrow: 'Customer Support & PQRS',
      title: 'Contact Us or Submit a PQRS Request',
      subtitle:
        'Have questions before subscribing or need to submit a formal Petition, Complaint, Claim, or Suggestion (PQRS)? Reach our support team directly.',
      tabs: {
        contact: 'Contact Us',
        pqrs: 'PQRS Form',
      },
      fields: {
        name: 'Full name',
        namePlaceholder: 'e.g. Alex Rivera',
        email: 'Email address',
        emailPlaceholder: 'you@email.com',
        workshop: 'Workshop or company (optional)',
        workshopPlaceholder: 'e.g. North 3D Print Lab',
        phone: 'Phone / WhatsApp (optional)',
        phonePlaceholder: '+1 555 000 0000',
        pqrsType: 'Request type (PQRS)',
        pqrsTypes: ['Petition', 'Complaint', 'Claim', 'Suggestion'],
        reference: 'Payment or account reference (optional)',
        referencePlaceholder: 'e.g. Paddle / Wompi receipt ID',
        subject: 'Subject',
        subjectPlaceholder: 'How can we help you?',
        message: 'Message / Detailed description',
        messagePlaceholder: 'Share the details of your inquiry or request...',
      },
      submitContact: 'Send Message',
      submitPqrs: 'Submit PQRS',
      sending: 'Sending...',
      successTitle: 'Request sent!',
      successBody:
        'Your message has been sent to support3dadmin@gmail.com. We will get back to you shortly.',
      sendAnother: 'Send another request',
      directEmailLabel: 'Direct support email:',
    },
    pricing: {
      eyebrow: 'Pricing',
      title: 'Simple plans tailored to your market',
      subtitle:
        'Pricing and payment methods automatically tailored to your country. Every plan includes full access with unlimited quotes.',
      regions: {
        co: 'Colombia (COP)',
        latam: 'LATAM (USD)',
        global: 'Spain, USA, Canada & UK',
      },
      regionNote: {
        co: 'Local payments in Colombia via Wompi: PSE, Nequi, Bancolombia, and cards in COP.',
        latam: 'Rest of Latin America: checkout in USD with international cards, Apple Pay, and PayPal.',
        global: 'Spain, United States, Canada & UK: checkout with credit/debit cards, Apple Pay, and PayPal.',
      },
      plans: [
        {
          id: 'monthly',
          name: 'Monthly · Pro Workshop',
          badge: null,
          price: { co: '$70.000', latam: '$20', global: '$30' },
          period: { co: 'COP / mo', latam: 'USD / mo', global: 'USD / mo' },
          description: 'Built for growing workshops that want full control month-to-month.',
          features: [
            'Multi-filament & hardware BOM quoter',
            'Automatic spool & supply stock deduction',
            'Orders, partial payments & PDF billing statements',
            'Multi-sheet Excel (.xlsx) export & team roles',
          ],
          cta: 'Choose Monthly',
          envKey: { co: 'VITE_CHECKOUT_CO_MONTHLY_URL', latam: 'VITE_CHECKOUT_LATAM_MONTHLY_URL', global: 'VITE_CHECKOUT_GLOBAL_MONTHLY_URL' },
        },
        {
          id: 'annual',
          name: 'Annual · Save 20%',
          badge: 'Most Popular',
          price: { co: '$672.000', latam: '$192', global: '$290' },
          period: { co: 'COP / yr', latam: 'USD / yr', global: 'USD / yr' },
          description: 'Full Pro Workshop access with the 20% annual discount already applied.',
          features: [
            'Everything in the Monthly plan',
            '20% savings compared to monthly billing',
            'Priority support & early access to new features',
            'Multi-company & team member invites included',
          ],
          cta: 'Choose Annual',
          envKey: { co: 'VITE_CHECKOUT_CO_ANNUAL_URL', latam: 'VITE_CHECKOUT_LATAM_ANNUAL_URL', global: 'VITE_CHECKOUT_GLOBAL_ANNUAL_URL' },
        },
        {
          id: 'lifetime',
          name: 'One-Time · Founding License',
          badge: 'First 20 workshops',
          price: { co: '$1.186.500', latam: '$339', global: '$399' },
          period: { co: 'COP · one-time', latam: 'USD · one-time', global: 'USD · one-time' },
          description: 'Indefinite license exclusively for our first 20 founding workshops.',
          features: [
            'Indefinite access with zero recurring fees',
            'Strictly limited to the first 20 workshops',
            'Assisted onboarding to import your spools',
            'Ideal for established workshops & print farms',
          ],
          cta: 'Get Founding License',
          envKey: { co: 'VITE_CHECKOUT_CO_LIFETIME_URL', latam: 'VITE_CHECKOUT_LATAM_LIFETIME_URL', global: 'VITE_CHECKOUT_GLOBAL_LIFETIME_URL' },
        },
      ],
      previewNotice: 'Launch reference pricing — checkout links configurable via environment variables.',
    },
    thankYou: {
      badge: 'Payment received',
      title: 'Welcome to 3D Admin!',
      subtitle:
        'We are provisioning your workshop. Check your email inbox in the next few minutes for your private invitation link.',
      stepsTitle: 'What happens next?',
      steps: [
        'Check your inbox (and spam folder) for your 3D Admin invitation email.',
        'Set your password and sign in to 3D Admin.',
        'Select your country, currency, and tax preset in seconds and add your first spools.',
      ],
      openApp: 'Go to 3D Admin',
      backHome: 'Back to home',
    },
    footer: {
      tagline: 'End-to-end management, multi-filament costing, BOM inventory, and financials for 3D printing workshops.',
      product: 'Product',
      markets: 'Markets',
      access: 'Access',
      openApp: 'Launch App',
      rights: 'All rights reserved.',
    },
  },
};
