export const LEGAL_CONTENT = {
  es: {
    backHome: 'Volver al inicio',
    lastUpdated: 'Última actualización: Diciembre 2026',
    tabs: [
      { id: 'terms', path: '/terminos', label: 'Términos de Servicio' },
      { id: 'privacy', path: '/privacidad', label: 'Política de Privacidad' },
      { id: 'refunds', path: '/reembolsos', label: 'Política de Reembolsos' },
    ],
    terms: {
      title: 'Términos de Servicio',
      intro:
        'Al acceder o suscribirte a 3D Admin ("el Servicio"), disponible en https://3d-admin-theta.vercel.app/, aceptas quedar vinculado por estos Términos de Servicio.',
      sections: [
        {
          heading: '1. Descripción del Servicio',
          body: '3D Admin es una plataforma SaaS de gestión integral para talleres y negocios de impresión 3D que incluye cotización multi-filamento, control de inventario y accesorios (BOM), seguimiento de producción, registro de pagos y exportación contable.',
        },
        {
          heading: '2. Cuentas y Acceso por Invitación',
          body: 'El acceso a la aplicación se habilita mediante invitación privada tras confirmar el pago del plan seleccionado. Eres responsable de mantener la confidencialidad de tus credenciales y de toda la actividad realizada bajo las cuentas de tu taller.',
        },
        {
          heading: '3. Planes, Pagos y Renovaciones',
          body: 'Ofrecemos planes Mensuales, Anuales y Licencias Únicas de lanzamiento (sujetas a disponibilidad de cupos). Los pagos se procesan de forma segura a través de nuestros proveedores autorizados (Wompi, Paddle o PayPal). Las suscripciones mensuales y anuales se renuevan automáticamente al final de cada periodo salvo cancelación previa.',
        },
        {
          heading: '4. Propiedad de tus Datos',
          body: 'Conservas el 100% de la propiedad sobre los datos que ingreses en 3D Admin (cotizaciones, inventario, clientes, pedidos y reportes). Puedes exportar tu información contable en formato Excel (.xlsx) en cualquier momento.',
        },
        {
          heading: '5. Uso Aceptable',
          body: 'Te comprometes a no intentar vulnerar la seguridad del servicio, el aislamiento multi-empresa, ni utilizar la plataforma para actividades ilícitas.',
        },
        {
          heading: '6. Limitación de Responsabilidad',
          body: '3D Admin se proporciona "tal cual". Aunque realizamos copias de seguridad y aplicamos buenas prácticas de disponibilidad, no seremos responsables por pérdidas indirectas derivadas de interrupciones de terceros o errores en los costos ingresados manualmente por el usuario.',
        },
      ],
    },
    privacy: {
      title: 'Política de Privacidad',
      intro:
        'En 3D Admin respetamos tu privacidad y protegemos los datos de tu taller de impresión 3D y los de tus clientes.',
      sections: [
        {
          heading: '1. Información que Recopilamos',
          body: 'Recopilamos el correo electrónico y nombre necesarios para crear tu cuenta, además de la información operativa que registres voluntariamente dentro de la plataforma (bobinas, insumos, impresoras, cotizaciones, pedidos, pagos y directorio de clientes).',
        },
        {
          heading: '2. Procesamiento de Pagos',
          body: 'No almacenamos números de tarjetas de crédito ni credenciales bancarias. Todos los pagos se procesan directamente en pasarelas certificadas (como Wompi, Paddle o PayPal) bajo sus propios estándares de seguridad PCI-DSS.',
        },
        {
          heading: '3. Almacenamiento y Aislamiento de Datos',
          body: 'La información se almacena en infraestructura en la nube con aislamiento estricto por taller mediante políticas de seguridad a nivel de fila (Row Level Security), garantizando que ningún otro taller pueda ver tus datos.',
        },
        {
          heading: '4. Uso de la Información',
          body: 'Utilizamos tus datos exclusivamente para operar el servicio, enviarte el enlace de invitación/activación, brindar soporte técnico y notificarte cambios relevantes en tu suscripción. No vendemos ni alquilamos tu información a terceros.',
        },
        {
          heading: '5. Tus Derechos',
          body: 'Puedes solicitar la exportación, corrección o eliminación definitiva de tu cuenta y los datos asociados de tu taller escribiendo a support3dadmin@gmail.com.',
        },
      ],
    },
    refunds: {
      title: 'Política de Reembolsos y Cancelaciones',
      intro:
        'Queremos que pruebes 3D Admin con total tranquilidad. Esta política explica cuándo aplica un reembolso y cómo cancelar tu suscripción.',
      sections: [
        {
          heading: '1. Garantía de Reembolso de 14 Días',
          body: 'Si adquieres un plan Mensual, Anual o Licencia Única y el servicio presenta un fallo técnico crítico que no podamos resolver o no cumple con lo descrito, puedes solicitar un reembolso completo dentro de los primeros 14 días calendario desde la compra.',
        },
        {
          heading: '2. Cancelación de Suscripciones',
          body: 'Puedes cancelar tu suscripción mensual o anual en cualquier momento antes de la siguiente fecha de cobro. Mantendrás el acceso completo hasta finalizar el periodo ya pagado y no se realizarán cargos posteriores.',
        },
        {
          heading: '3. Renovaciones',
          body: 'Los cobros por renovación automática no son reembolsables una vez transcurrido el periodo, salvo error de facturación duplicado o falla técnica comprobada.',
        },
        {
          heading: '4. Cómo Solicitar un Reembolso',
          body: 'Envía tu solicitud a support3dadmin@gmail.com indicando el correo con el que realizaste la compra y el comprobante de pago de Wompi, Paddle o PayPal. Procesaremos la devolución por el mismo medio de pago utilizado dentro de los plazos bancarios estándar (5 a 10 días hábiles).',
        },
      ],
    },
  },
  en: {
    backHome: 'Back to home',
    lastUpdated: 'Last updated: December 2026',
    tabs: [
      { id: 'terms', path: '/terms', label: 'Terms of Service' },
      { id: 'privacy', path: '/privacy', label: 'Privacy Policy' },
      { id: 'refunds', path: '/refunds', label: 'Refund Policy' },
    ],
    terms: {
      title: 'Terms of Service',
      intro:
        'By accessing or subscribing to 3D Admin ("the Service"), available at https://3d-admin-theta.vercel.app/, you agree to be bound by these Terms of Service.',
      sections: [
        {
          heading: '1. Description of Service',
          body: '3D Admin is a SaaS workshop management platform for 3D printing businesses, including multi-filament quoting, spool and hardware (BOM) inventory, production tracking, payment records, and Excel accounting exports.',
        },
        {
          heading: '2. Accounts & Invitation Access',
          body: 'Access to the application is provisioned via private invitation after payment confirmation for your selected plan. You are responsible for safeguarding your login credentials and all activity under your workshop accounts.',
        },
        {
          heading: '3. Plans, Billing & Renewals',
          body: 'We offer Monthly, Annual, and limited Founding One-Time Licenses. Payments are processed securely through authorized payment providers (Paddle, Wompi, or PayPal). Monthly and Annual subscriptions renew automatically unless cancelled prior to the next billing date.',
        },
        {
          heading: '4. Data Ownership',
          body: 'You retain 100% ownership of all data you enter into 3D Admin (quotes, inventory, customers, orders, and reports). You may export your accounting data to Excel (.xlsx) at any time.',
        },
        {
          heading: '5. Acceptable Use',
          body: 'You agree not to attempt to bypass security controls, multi-tenant isolation, or use the platform for unlawful activities.',
        },
        {
          heading: '6. Limitation of Liability',
          body: '3D Admin is provided on an "as is" basis. While we maintain backups and industry-standard availability practices, we are not liable for indirect losses arising from third-party outages or manual cost entry errors.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      intro:
        'At 3D Admin, we respect your privacy and protect the operational data of your 3D printing workshop and your customers.',
      sections: [
        {
          heading: '1. Information We Collect',
          body: 'We collect the email address and name required to provision your account, along with the operational data you voluntarily record inside the platform (spools, supplies, printers, quotes, orders, payments, and customer directory).',
        },
        {
          heading: '2. Payment Processing',
          body: 'We never store credit card numbers or banking credentials. All transactions are processed directly by PCI-DSS compliant payment processors (such as Paddle, Wompi, or PayPal).',
        },
        {
          heading: '3. Storage & Tenant Isolation',
          body: 'Data is stored on cloud infrastructure with strict workshop-level isolation enforced via Row Level Security (RLS) policies, ensuring no other workshop can access your records.',
        },
        {
          heading: '4. How We Use Information',
          body: 'We use your data strictly to operate the Service, deliver your invitation/activation link, provide support, and communicate essential billing updates. We never sell or rent your data to third parties.',
        },
        {
          heading: '5. Your Rights',
          body: 'You may request export, correction, or permanent deletion of your account and associated workshop data at any time by emailing support3dadmin@gmail.com.',
        },
      ],
    },
    refunds: {
      title: 'Refund & Cancellation Policy',
      intro:
        'We want you to try 3D Admin with confidence. This policy outlines when refunds apply and how to cancel your subscription.',
      sections: [
        {
          heading: '1. 14-Day Refund Guarantee',
          body: 'If you purchase a Monthly, Annual, or One-Time Founding License and experience an unresolved critical technical issue or the platform does not match its description, you may request a full refund within 14 calendar days of purchase.',
        },
        {
          heading: '2. Subscription Cancellation',
          body: 'You can cancel your monthly or annual subscription at any time before your next renewal date. You will retain full access through the end of the current paid period with no further charges.',
        },
        {
          heading: '3. Renewals',
          body: 'Automatic renewal charges are non-refundable once processed, except in cases of duplicate billing or verified technical error.',
        },
        {
          heading: '4. How to Request a Refund',
          body: 'Email your request to support3dadmin@gmail.com with the email used at checkout and your Paddle, Wompi, or PayPal receipt. Approved refunds are issued to the original payment method within standard banking timelines (5–10 business days).',
        },
      ],
    },
  },
};
