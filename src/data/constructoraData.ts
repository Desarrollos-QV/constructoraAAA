export type ProjectCategory =
  | 'todos'
  | 'corporativo'
  | 'residencial'
  | 'infraestructura'
  | 'industrial'

export interface ProjectSpec {
  label: string
  value: string
}

export interface ProjectItem {
  id: string
  code: string
  title: string
  subtitle: string
  category: Exclude<ProjectCategory, 'todos'>
  categoryLabel: string
  location: string
  coordinates: string
  year: string
  area: string
  heightOrSpan: string
  certification: string
  image: string
  summary: string
  challenge: string
  solution: string
  specs: ProjectSpec[]
  highlights: string[]
}

export interface XRayHotspot {
  id: string
  index: string
  title: string
  tag: string
  x: number
  y: number
  metric: string
  description: string
}

export interface CapabilityItem {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  metrics: { label: string; value: string }[]
  deliverables: string[]
  blueprintType: 'tower' | 'bridge' | 'bim' | 'industrial'
}

export interface ProcessPhase {
  id: string
  step: string
  duration: string
  title: string
  subtitle: string
  description: string
  deliverables: string[]
  code: string
}

export const HERO_METRICS = [
  { label: 'SUPERFICIE EJECUTADA', value: '+1.48M m²' },
  { label: 'CERTIFICACIÓN', value: 'ISO 9001 · LEED' },
  { label: 'ÍNDICE SEGURIDAD', value: 'AAA · 99.8%' },
]

export const STATS_ITEMS = [
  {
    id: 'years',
    numeric: 28,
    suffix: '+',
    prefix: '',
    label: 'Años de Ingeniería',
    detail: 'Trayectoria ininterrumpida en proyectos de alta complejidad estructural.',
    code: 'EST. 1998',
  },
  {
    id: 'projects',
    numeric: 146,
    suffix: '',
    prefix: '',
    label: 'Obras Emblemáticas',
    detail: 'Torres corporativas, complejos residenciales e infraestructura crítica.',
    code: 'ENTREGAS 100%',
  },
  {
    id: 'area',
    numeric: 1.48,
    suffix: 'M',
    prefix: '',
    decimals: 2,
    label: 'm² Construidos',
    detail: 'Ejecución bajo metodología BIM 5D con control milimétrico de obra.',
    code: 'PRECISIÓN ±2MM',
  },
  {
    id: 'safety',
    numeric: 99.4,
    suffix: '%',
    prefix: '',
    decimals: 1,
    label: 'Cumplimiento en Plazo',
    detail: 'Trazabilidad financiera, logística predictiva y cero desvíos críticos.',
    code: 'GARANTÍA AAA',
  },
]

export const MARQUEE_TOKENS = [
  'EDIFICACIÓN VERTICAL AAA',
  'INGENIERÍA SÍSMICA AVANZADA',
  'MODELADO BIM 5D',
  'INFRAESTRUCTURA MONUMENTAL',
  'CERTIFICACIÓN LEED PLATINUM',
  'CONCRETO ARQUITECTÓNICO H-50',
  'EJECUCIÓN LLAVE EN MANO',
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'torre-aurea',
    code: 'OBRA // 01',
    title: 'Torre Áurea 360',
    subtitle: 'Corporativo Clase AAA & Terrazas Bioclimáticas',
    category: 'corporativo',
    categoryLabel: 'Corporativo',
    location: 'Distrito Financiero Reforma',
    coordinates: '19.4270° N, 99.1677° W',
    year: '2025',
    area: '84,500 m²',
    heightOrSpan: '186 m · 42 Niveles',
    certification: 'LEED Platinum',
    image: '/images/project-aurea.jpg',
    summary:
      'Rascacielos corporativo con exoesqueleto de bronce anodizado, terrazas en voladizo de 11 metros y fachada inteligente de doble piel.',
    challenge:
      'Construir una torre de 42 niveles sobre suelo sísmico de alta compresibilidad manteniendo plantas completamente libres de columnas.',
    solution:
      'Cimentación con 68 pilas excavadas a 52 m, núcleo rígido postensado y 48 disipadores sísmicos viscosos integrados en un diagrid perimetral.',
    specs: [
      { label: 'Acero Estructural', value: '9,400 Toneladas A-992' },
      { label: 'Concreto Alta Resistencia', value: '42,000 m³ (f’c 550)' },
      { label: 'Reducción Energética', value: '-41% vs. ASHRAE 90.1' },
      { label: 'Plazo de Ejecución', value: '29 Meses (2 meses antes)' },
    ],
    highlights: [
      'Voladizos estructurales de 11 m con jardines de altura',
      'Gemelo digital BIM 5D en operación continua',
      'Sistema de captación pluvial y planta de tratamiento 100%',
    ],
  },
  {
    id: 'residencial-vertice',
    code: 'OBRA // 02',
    title: 'Residencial Vértice',
    subtitle: 'Arquitectura Brutalista-Cálida en Concreto y Travertino',
    category: 'residencial',
    categoryLabel: 'Residencial Lujo',
    location: 'Bosques de las Lomas',
    coordinates: '19.3910° N, 99.2512° W',
    year: '2025',
    area: '24,200 m²',
    heightOrSpan: '18 Residencias · 9 Niveles',
    certification: 'WELL Gold',
    image: '/images/project-vertice.jpg',
    summary:
      'Colección exclusiva de residencias escultóricas donde el hormigón aparente entablonado dialoga con piedra travertino, cristal ultra-claro y espejos de agua.',
    challenge:
      'Lograr acabados de concreto arquitectónico monolítico pigmentado sin juntas visibles en muros portantes de 7.2 metros de altura.',
    solution:
      'Cimbra fenólica CNC de precisión alemana, mezclas autocompactables dosificadas en sitio y aislamiento acústico flotante grado estudio.',
    specs: [
      { label: 'Concreto Aparente', value: '11,800 m³ Pigmentado' },
      { label: 'Aislamiento Acústico', value: 'STC 64 Doble Cámara' },
      { label: 'Claros sin Columnas', value: 'Hasta 14.5 metros' },
      { label: 'Domótica Integrada', value: 'Protocolo KNX + DALI-2' },
    ],
    highlights: [
      'Espejo de agua reflectante perimetral de 1,400 m²',
      'Cancelaría minimalista europea con perfiles ocultos',
      'Certificación acústica y lumínica WELL Gold',
    ],
  },
  {
    id: 'puente-horizonte',
    code: 'OBRA // 03',
    title: 'Puente Horizonte',
    subtitle: 'Infraestructura Atirantada de Gran Claro',
    category: 'infraestructura',
    categoryLabel: 'Infraestructura',
    location: 'Corredor Interurbano Pacífico',
    coordinates: '20.6597° N, 103.3496° W',
    year: '2024',
    area: '1.85 km Longitud',
    heightOrSpan: 'Claro Principal 420 m',
    certification: 'ENVISION Platinum',
    image: '/images/project-puente.jpg',
    summary:
      'Puente atirantado monumental con pilones escultóricos de concreto postensado e iluminación arquitectónica dinámica en tirantes de acero.',
    challenge:
      'Salvar una barranca de 165 metros de profundidad bajo vientos transversales de hasta 180 km/h sin interrumpir el ecosistema inferior.',
    solution:
      'Construcción por dovelas en doble voladizo equilibrado con carros de avance hidráulicos y tablero aerodinámico verificado en túnel de viento.',
    specs: [
      { label: 'Acero de Presfuerzo', value: '14,800 Toneladas' },
      { label: 'Altura de Pilones', value: '148 metros sobre cauce' },
      { label: 'Vida Útil de Diseño', value: '100+ Años monitoreo SHM' },
      { label: 'Sensores Estructurales', value: '320 Fibra Óptica en vivo' },
    ],
    highlights: [
      'Monitoreo estructural en tiempo real 24/7 (SHM)',
      'Iluminación LED escénica de bajo consumo nocturno',
      'Premio Internacional a la Excelencia en Ingeniería Civil',
    ],
  },
  {
    id: 'centro-nexus',
    code: 'OBRA // 04',
    title: 'Terminal Intermodal Nexus',
    subtitle: 'Hub Aero-Logístico de Concreto Postensado & Cristal',
    category: 'industrial',
    categoryLabel: 'Hub Logístico',
    location: 'Corredor Metropolitano Norte',
    coordinates: '25.6866° N, 100.3161° W',
    year: '2026',
    area: '180,000 m²',
    heightOrSpan: 'Claro Libre 62 m · Cubierta Suspendida',
    certification: 'EDGE Zero Carbon',
    image: '/images/project-nexus.jpg',
    summary:
      'Complejo intermodal y logístico de última generación con cubierta catenaria de concreto presforzado, fachada acristalada de 18 metros y operación automatizada.',
    challenge:
      'Ejecutar una cubierta suspendida monumental sin apoyos intermedios manteniendo vialidades operativas y cronograma Fast-Track de 16 meses.',
    solution:
      'Prefabricación industrializada de costillas portantes de concreto H-50, tensado de cables de alta resistencia y logística de obra sincronizada en BIM 5D.',
    specs: [
      { label: 'Claro Libre Cubierta', value: '62 Metros sin Columnas' },
      { label: 'Capacidad Solar', value: '6.4 MW Fotovoltaicos' },
      { label: 'Planicidad de Pisos', value: 'Fmin 100 Superplana' },
      { label: 'Plazo Record', value: '16 Meses Llave en Mano' },
    ],
    highlights: [
      'Operación Carbono Neutral certificada EDGE Zero Carbon',
      'Estructura antisísmica de pilares inclinados postensados',
      'Subestación eléctrica dedicada redundante de 30 MVA',
    ],
  },
]

export const XRAY_HOTSPOTS: XRayHotspot[] = [
  {
    id: 'crown',
    index: '01',
    title: 'Amortiguador de Masa Sintonizada (TMD)',
    tag: 'CORONAMIENTO · NIVEL 42',
    x: 50,
    y: 16,
    metric: '380 TON · -42% OSCILACIÓN',
    description:
      'Péndulo inercial hidráulico integrado en la corona estructural que neutraliza cargas de viento extremo y micro-vibraciones en pisos superiores.',
  },
  {
    id: 'facade',
    index: '02',
    title: 'Envolvente Doble Piel Low-E',
    tag: 'FACHADA BIOCLIMÁTICA',
    x: 63,
    y: 43,
    metric: 'U-VALUE 1.1 W/m²K',
    description:
      'Muro cortina unitizado de aluminio anodizado bronce con cámara acústica ventilada y sensores solares que reducen 38% la demanda HVAC.',
  },
  {
    id: 'exoskeleton',
    index: '03',
    title: 'Diagrid Perimetral Acero A-992',
    tag: 'SISTEMA SÍSMICO DUAL',
    x: 37,
    y: 56,
    metric: 'CLAROS LIBRES 18.5 M',
    description:
      'Retícula diagonal perimetral que absorbe esfuerzos cortantes laterales, eliminando columnas interiores y multiplicando la flexibilidad espacial.',
  },
  {
    id: 'foundation',
    index: '04',
    title: 'Cimentación Profunda & Aislamiento',
    tag: 'SUBESTRUCTURA · -48M',
    x: 52,
    y: 82,
    metric: '64 PILAS · AISLADORES LRB',
    description:
      'Pilas de hormigón armado H-50 empotradas en estrato rocoso con aisladores sísmicos elastoméricos de núcleo de plomo de última generación.',
  },
]

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'vertical',
    number: '01',
    title: 'Edificación Vertical AAA',
    subtitle: 'Torres Corporativas, Uso Mixto & Hotelería',
    description:
      'Ejecutamos rascacielos de alto desempeño estructural, combinando núcleos postensados, estructuras mixtas acero-concreto y fachadas unitizadas de precisión milimétrica.',
    metrics: [
      { label: 'Altura Máxima Ejecutada', value: '215 m' },
      { label: 'Tolerancia Estructural', value: '±2.0 mm' },
      { label: 'Estándar Certificado', value: 'LEED & WELL' },
    ],
    deliverables: [
      'Ingeniería de valor y optimización de acero/hormigón',
      'Disipación sísmica y aislamiento de base avanzado',
      'Fachadas arquitectónicas de alto rendimiento térmico',
    ],
    blueprintType: 'tower',
  },
  {
    id: 'infrastructure',
    number: '02',
    title: 'Infraestructura & Obra Civil',
    subtitle: 'Puentes, Viaductos & Obras Hidráulicas',
    description:
      'Infraestructura monumental diseñada para operar más de un siglo. Resolvemos grandes claros, geotecnia compleja y logística en terrenos de alta exigencia.',
    metrics: [
      { label: 'Vida Útil de Diseño', value: '100+ Años' },
      { label: 'Claro Máximo Atirantado', value: '420 m' },
      { label: 'Monitoreo Estructural', value: 'SHM 24/7' },
    ],
    deliverables: [
      'Puentes atirantados, viaductos y pasos a desnivel',
      'Túneles, cimentaciones especiales y muros pantalla',
      'Sistemas de monitoreo de salud estructural por fibra óptica',
    ],
    blueprintType: 'bridge',
  },
  {
    id: 'bim',
    number: '03',
    title: 'Ingeniería BIM 5D & Gemelo Digital',
    subtitle: 'Construimos Dos Veces: Primero Digital, Luego Físico',
    description:
      'Cada proyecto nace como un modelo federado BIM LOD 400 vinculado a costo y tiempo en vivo, detectando el 100% de interferencias antes de colar el primer metro cúbico.',
    metrics: [
      { label: 'Interferencias Resueltas', value: '100% Pre-Obra' },
      { label: 'Desviación Presupuestal', value: '< 1.2%' },
      { label: 'Escaneo LiDAR Drone', value: 'Semanal' },
    ],
    deliverables: [
      'Coordinación multidisciplinaria Arquitectura + Estructura + MEP',
      'Control de avance en nube con nubes de puntos LiDAR 3D',
      'Entrega de Gemelo Digital listo para Facility Management',
    ],
    blueprintType: 'bim',
  },
  {
    id: 'industrial',
    number: '04',
    title: 'Complejos Industriales Llave en Mano',
    subtitle: 'Naves 4.0, Data Centers & Hubs Logísticos',
    description:
      'Velocidad de ejecución récord bajo modalidad Fast-Track y EPC. Especialistas en pisos superplanos para robótica, cuartos limpios e infraestructura eléctrica de misión crítica.',
    metrics: [
      { label: 'Velocidad Constructiva', value: '12,000 m²/mes' },
      { label: 'Planicidad de Pisos', value: 'Fmin 100' },
      { label: 'Modalidad', value: 'EPC / Fast-Track' },
    ],
    deliverables: [
      'Diseño estructural prefabricado y montaje acelerado',
      'Infraestructura Tier III / IV para Data Centers y manufactura',
      'Integración solar fotovoltaica y certificación EDGE Zero Carbon',
    ],
    blueprintType: 'industrial',
  },
]

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    id: 'phase-1',
    step: '01',
    duration: 'SEMANAS 01 – 06',
    title: 'Viabilidad, Geotecnia & BIM 5D',
    subtitle: 'Arquitectura de Precisión Digital',
    description:
      'Estudios mecánicos de suelo, ingeniería de valor y modelado integral BIM LOD 400. Validamos presupuesto cerrado, ruta crítica y cero colisiones antes de movilizar maquinaria.',
    deliverables: ['Estudio Geotécnico', 'Modelo BIM 5D', 'Presupuesto Precio Alzado'],
    code: 'PHASE // PRE-CON',
  },
  {
    id: 'phase-2',
    step: '02',
    duration: 'MESES 02 – 09',
    title: 'Cimentación & Superestructura',
    subtitle: 'El Esqueleto Monumental',
    description:
      'Excavaciones profundas, pilotes, losas postensadas y montaje de estructura metálica pesada con control topográfico láser diario y laboratorio de concreto certificado en obra.',
    deliverables: ['Pruebas Ultrasónicas', 'Trazabilidad Acero', 'Escaneo LiDAR Semanal'],
    code: 'PHASE // STRUCT',
  },
  {
    id: 'phase-3',
    step: '03',
    duration: 'MESES 10 – 16',
    title: 'Envolvente, Sistemas MEP & Acabados AAA',
    subtitle: 'Piel Arquitectónica & Inteligencia',
    description:
      'Instalación de muros cortina unitizados, sistemas HVAC de alta eficiencia, domótica integral y acabados artesanales en piedra natural, maderas certificadas y metales arquitectónicos.',
    deliverables: ['Pruebas Hermeticidad', 'Automatización BMS', 'Curaduría de Materiales'],
    code: 'PHASE // ENVELOPE',
  },
  {
    id: 'phase-4',
    step: '04',
    duration: 'CIERRE & GARANTÍA',
    title: 'Comisionamiento & Entrega Llave en Mano',
    subtitle: 'Operación Certificada desde el Día Uno',
    description:
      'Pruebas integrales de carga, certificación LEED/WELL, entrega de Gemelo Digital As-Built y garantía estructural extendida con equipo dedicado de soporte post-entrega.',
    deliverables: ['Gemelo Digital As-Built', 'Certificación LEED', 'Garantía Estructural 10 Años'],
    code: 'PHASE // HANDOVER',
  },
]
