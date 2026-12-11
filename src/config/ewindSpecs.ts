export type EwindVersionId = 'comfort' | 'luxury';

export type SpecCategoryId =
  | 'parametros'
  | 'propulsion'
  | 'conduccion'
  | 'seguridad'
  | 'diseno'
  | 'confort'
  | 'herramientas';

export type SpecValue = boolean | string;

export interface EwindSpecRow {
  id: string;
  category: SpecCategoryId;
  label: string;
  comfort: SpecValue;
  luxury: SpecValue;
  highlight?: boolean;
}

export interface EwindCategoryMeta {
  id: SpecCategoryId;
  title: string;
  subtitle: string;
}

export interface EwindColorOption {
  id: 'azul-alice' | 'azul' | 'purpura' | 'negro' | 'blanco';
  name: string;
  swatchHex: string;
  glowHex: string;
  imageSrc: string;
}

export interface UruguayRouteItem {
  id: string;
  destination: string;
  distanceKm: number;
  roundTripKm: number;
  origin: string;
  tag: string;
}

export interface V2LApplianceItem {
  id: string;
  name: string;
  watts: number;
  hoursAt50Pct: string;
  note: string;
}

export interface XRayHotspot {
  id: string;
  code: string;
  xPercent: number;
  yPercent: number;
  title: string;
  metric: string;
  detail: string;
  category: 'bateria' | 'motor' | 'adas' | 'confort';
  luxuryOnly?: boolean;
}

export interface ComfortCardItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  specBadge: string;
  imageSrc: string;
  luxuryHighlight?: string;
}

export const EWIND_COMMERCIAL = {
  modelName: 'JMEV EWIND',
  subtitle: 'SUV 100% Eléctrico',
  advisorName: 'Bautista',
  whatsappDisplay: '092 448 446',
  whatsappNumber: '59892448446',
  versions: {
    comfort: {
      id: 'comfort' as const,
      name: 'Comfort',
      priceFormatted: 'USD 27.990',
      priceNumeric: 27990,
      tagline: '610 km CLTC · 165 kW · Pantalla 14,6" · Cuero sintético eléctrico',
    },
    luxury: {
      id: 'luxury' as const,
      name: 'Luxury',
      priceFormatted: 'USD 30.990',
      priceNumeric: 30990,
      tagline: 'Cámara 360° · ADAS completo · Techo panorámico · Portón eléctrico · 8 parlantes',
    },
  },
  priceNote: 'Precios vigentes al día de hoy, sujetos a variación sin previo aviso.',
  legalDisclaimer:
    'Página de carácter estrictamente informativo. No constituye contrato ni oferta vinculante.',
  autonomyDisclaimer:
    '610 km corresponde al ciclo de homologación CLTC de ficha técnica. La autonomía real depende de velocidad, clima, climatización y estilo de manejo (referencia WLTP ~510 km est.; uso real típico ~450–480 km est.).',
};

export const EWIND_COLORS: EwindColorOption[] = [
  {
    id: 'azul-alice',
    name: 'Azul Alice',
    swatchHex: '#89B6E8',
    glowHex: '#89B6E8',
    imageSrc: './colors/ewind-azul-alice.webp',
  },
  {
    id: 'azul',
    name: 'Azul',
    swatchHex: '#1D4ED8',
    glowHex: '#38BDF8',
    imageSrc: './colors/ewind-azul.webp',
  },
  {
    id: 'purpura',
    name: 'Púrpura',
    swatchHex: '#6D28D9',
    glowHex: '#A78BFA',
    imageSrc: './colors/ewind-purpura.webp',
  },
  {
    id: 'negro',
    name: 'Negro',
    swatchHex: '#111622',
    glowHex: '#64748B',
    imageSrc: './colors/ewind-negro.webp',
  },
  {
    id: 'blanco',
    name: 'Blanco',
    swatchHex: '#EDF2F7',
    glowHex: '#CBD5E1',
    imageSrc: './colors/ewind-blanco.webp',
  },
];

export const URUGUAY_ROUTES: UruguayRouteItem[] = [
  {
    id: 'piriapolis',
    destination: 'Piriápolis',
    distanceKm: 100,
    roundTripKm: 200,
    origin: 'Montevideo',
    tag: 'Costa cercana',
  },
  {
    id: 'punta-del-este',
    destination: 'Punta del Este',
    distanceKm: 135,
    roundTripKm: 270,
    origin: 'Montevideo',
    tag: 'Clásico fin de semana',
  },
  {
    id: 'jose-ignacio',
    destination: 'José Ignacio',
    distanceKm: 165,
    roundTripKm: 330,
    origin: 'Montevideo',
    tag: 'Ruta Interbalnearia + 10',
  },
  {
    id: 'colonia',
    destination: 'Colonia del Sacramento',
    distanceKm: 180,
    roundTripKm: 360,
    origin: 'Montevideo',
    tag: 'Ruta 1 completa',
  },
  {
    id: 'rocha',
    destination: 'Rocha',
    distanceKm: 210,
    roundTripKm: 420,
    origin: 'Montevideo',
    tag: 'Ruta 9 hacia el Este',
  },
  {
    id: 'punta-del-diablo',
    destination: 'Punta del Diablo',
    distanceKm: 298,
    roundTripKm: 596,
    origin: 'Montevideo',
    tag: 'Tramo largo · 1 carga rápida 25 min',
  },
];

export const V2L_APPLIANCES: V2LApplianceItem[] = [
  {
    id: 'cafetera',
    name: 'Cafetera Espresso',
    watts: 1200,
    hoursAt50Pct: '~26 h',
    note: 'Café recién hecho en la playa o en ruta directo desde el EWIND.',
  },
  {
    id: 'heladera',
    name: 'Heladera portátil',
    watts: 65,
    hoursAt50Pct: '~480 h',
    note: 'Conservación continua durante escapadas de varios días.',
  },
  {
    id: 'oficina',
    name: 'Notebook + Starlink',
    watts: 150,
    hoursAt50Pct: '~210 h',
    note: 'Estación de trabajo remota 220V sin depender de enchufes.',
  },
  {
    id: 'proyector',
    name: 'Proyector + Audio',
    watts: 220,
    hoursAt50Pct: '~140 h',
    note: 'Cine al aire libre y música donde estaciones.',
  },
  {
    id: 'parrilla',
    name: 'Parrilla eléctrica',
    watts: 2000,
    hoursAt50Pct: '~15 h',
    note: 'Potencia real de sobra gracias a la descarga externa de 6,6 kW.',
  },
  {
    id: 'respaldo-hogar',
    name: 'Respaldo hogar esencial',
    watts: 600,
    hoursAt50Pct: '~52 h',
    note: 'Mantiene heladera, luces LED y Wi-Fi activos ante cortes de red.',
  },
];

export const XRAY_HOTSPOTS: XRayHotspot[] = [
  {
    id: 'bateria-lfp',
    code: 'LFP · 70,39',
    xPercent: 50,
    yPercent: 64,
    title: 'Batería Litio - Ferrofosfato',
    metric: '70,39 kWh · 610 km CLTC',
    detail:
      'Química LFP de alta estabilidad térmica integrada en el piso para centro de gravedad bajo y gran durabilidad.',
    category: 'bateria',
  },
  {
    id: 'motor-pmsm',
    code: 'PMSM · 165',
    xPercent: 25,
    yPercent: 53,
    title: 'Motor Síncrono de Imanes Permanentes',
    metric: '165 kW (224 cv) · 210 Nm',
    detail:
      'Tracción delantera silenciosa con aceleración de 0 a 100 km/h en 8,9 s y velocidad máxima de 170 km/h.',
    category: 'motor',
  },
  {
    id: 'carga-v2l',
    code: 'DC · V2L',
    xPercent: 73,
    yPercent: 52,
    title: 'Carga Rápida 25 min + V2L 6,6 kW',
    metric: '30–80% en 25 min · 220V',
    detail:
      'Recuperación rápida en ruta, carga lenta doméstica (11–13 h máx. 6,6 kW) y descarga externa V2L 220V de 6,6 kW.',
    category: 'bateria',
  },
  {
    id: 'radares-360',
    code: '360° · 14S',
    xPercent: 81,
    yPercent: 43,
    title: 'Radares 6+6, BSD y Cámara 360°',
    metric: 'Visión panorámica + 2 BSD',
    detail:
      'Luxury suma 6 radares delanteros, 6 traseros, 2 sensores de ángulo muerto (BSD), FCTA/RCTA y cámara panorámica 360°.',
    category: 'adas',
    luxuryOnly: true,
  },
  {
    id: 'aeb-fsra',
    code: 'ADAS · L2',
    xPercent: 18,
    yPercent: 42,
    title: 'Frenado AEB + Crucero Adaptativo FSRA',
    metric: 'FCW · AEB · LKA · TJA/HWA',
    detail:
      'Asistencia integral en autopista y atascos: frenado autónomo, mantenimiento de carril de emergencia (ELK) y luces IHC.',
    category: 'adas',
    luxuryOnly: true,
  },
  {
    id: 'seguridad-airbags',
    code: 'SAFE · ESC',
    xPercent: 54,
    yPercent: 34,
    title: 'Protección Integral + 6 Airbags',
    metric: 'ESC · ABS · EBD · HSA · HDC',
    detail:
      'Airbags frontales y laterales de serie en Comfort (4), ampliados con airbags de cortina en Luxury (6), más ISOFIX y corte por colisión.',
    category: 'confort',
  },
];

export const COMFORT_CARDS: ComfortCardItem[] = [
  {
    id: 'cockpit-digital',
    tag: 'Cockpit Digital',
    title: 'Pantalla táctil 14,6" + Panel LCD 9,2"',
    subtitle:
      'Interfaz central flotante de alta definición combinada con instrumental digital de 9,2" y volante multifunción.',
    specBadge: '14,6" + 9,2" LCD',
    imageSrc: './photos/ewind-interior-cockpit.webp',
  },
  {
    id: 'techo-ambiental',
    tag: 'Atmósfera Luxury',
    title: 'Techo Panorámico & Iluminación Ambiental',
    subtitle:
      'Cabina luminosa de día y envolvente de noche con luz ambiental configurable y techo panorámico de cristal.',
    specBadge: 'Techo Panorámico',
    imageSrc: './photos/ewind-cabin-ambient.webp',
    luxuryHighlight: 'Exclusivo Luxury',
  },
  {
    id: 'maletero-450l',
    tag: 'Versatilidad SUV',
    title: 'Maletero 450 L + Portón Trasero Eléctrico',
    subtitle:
      'Amplio volumen útil con respaldo trasero abatible fraccionable para equipaje familiar y viajes largos.',
    specBadge: '450 L · Eléctrico',
    imageSrc: './photos/ewind-trunk-450l.webp',
    luxuryHighlight: 'Portón eléctrico en Luxury',
  },
  {
    id: 'clima-purificador',
    tag: 'Aire Puro',
    title: 'Climatizador Bizona + PM 2.5 + Ionizador',
    subtitle:
      'Climatización automática bizona con calefacción por calor residual y salidas traseras; Luxury agrega filtro PM 2.5 y purificador de iones negativos.',
    specBadge: 'Bizona · PM 2.5',
    imageSrc: './photos/ewind-exterior-top.webp',
    luxuryHighlight: 'PM 2.5 e ionizador en Luxury',
  },
  {
    id: 'asientos-cuero',
    tag: 'Ergonomía Eléctrica',
    title: 'Cuero Sintético Eléctrico (6 + 4 Posiciones)',
    subtitle:
      'Butaca del conductor con ajuste eléctrico de 6 posiciones y acompañante de 4 posiciones de serie en ambas versiones.',
    specBadge: '6 pos. + 4 pos.',
    imageSrc: './photos/ewind-interior-cockpit.webp',
    luxuryHighlight: 'Reposabrazos trasero en Luxury',
  },
  {
    id: 'conectividad-audio',
    tag: 'Acceso & Audio',
    title: 'Llave Bluetooth, Carga Inalámbrica y 6/8 Altavoces',
    subtitle:
      'Arranque por proximidad, cargador inalámbrico para celular, 4 puertos USB/Tipo-C (2 delanteros + 2 traseros) y audio envolvente.',
    specBadge: 'Bluetooth · Qi · 6/8',
    imageSrc: './photos/ewind-hero-street.webp',
    luxuryHighlight: '8 altavoces en Luxury',
  },
];

export const EWIND_CATEGORIES: EwindCategoryMeta[] = [
  {
    id: 'parametros',
    title: 'Parámetros del vehículo',
    subtitle: 'Dimensiones SUV, batería LFP 70,39 kWh, autonomía CLTC y prestaciones',
  },
  {
    id: 'propulsion',
    title: 'Propulsión y dirección',
    subtitle: 'Motor PMSM 165 kW, tiempos de carga, suspensión multibrazo y llantas R19',
  },
  {
    id: 'conduccion',
    title: 'Control de conducción inteligente',
    subtitle: 'Radares, cámaras y suite completa de asistencias ADAS',
  },
  {
    id: 'seguridad',
    title: 'Equipamiento de seguridad',
    subtitle: 'Control de estabilidad, airbags, acceso inteligente y protección pasiva',
  },
  {
    id: 'diseno',
    title: 'Diseño dinámico',
    subtitle: 'Colores oficiales, iluminación LED continua, espejos y alzavidrios',
  },
  {
    id: 'confort',
    title: 'Confort y conveniencia',
    subtitle: 'Climatización bizona, pantallas 14,6" + 9,2", cuero eléctrico y techo panorámico',
  },
  {
    id: 'herramientas',
    title: 'Herramientas y accesorios',
    subtitle: 'Conectividad USB/12V, herramientas y descarga externa 220V (V2L 6,6 kW)',
  },
];

/**
 * 100% literal specification table transcribed row-by-row from pages 2, 3, 4 and 5
 * of the official JMEV EWIND datasheet (all 117 official rows, zero skipped).
 */
export const EWIND_SPECS: EwindSpecRow[] = [
  // =========================================================================
  // 1. PARÁMETROS DEL VEHÍCULO (Page 2 — 15 rows)
  // =========================================================================
  {
    id: 'par-tipo-bateria',
    category: 'parametros',
    label: 'Tipo de batería',
    comfort: 'Litio - ferrofosfato',
    luxury: 'Litio - ferrofosfato',
    highlight: true,
  },
  {
    id: 'par-traccion',
    category: 'parametros',
    label: 'Tracción / Modo de conducción',
    comfort: 'Motor delantero, tracción delantera',
    luxury: 'Motor delantero, tracción delantera',
  },
  {
    id: 'par-estructura',
    category: 'parametros',
    label: 'Estructura de la carrocería',
    comfort: 'SUV',
    luxury: 'SUV',
  },
  {
    id: 'par-dimensiones',
    category: 'parametros',
    label: 'Dimensiones (Largo x Ancho x Alto) (mm)',
    comfort: '4640*1870*1685',
    luxury: '4640*1870*1685',
  },
  {
    id: 'par-distancia-ejes',
    category: 'parametros',
    label: 'Distancia entre ejes (mm)',
    comfort: '2770',
    luxury: '2770',
  },
  {
    id: 'par-via',
    category: 'parametros',
    label: 'Vía delantera/trasera (mm)',
    comfort: '1585/ 1595',
    luxury: '1585/ 1595',
  },
  {
    id: 'par-altura-libre',
    category: 'parametros',
    label: 'Altura libre al suelo mínima (mm)',
    comfort: '160',
    luxury: '160',
  },
  {
    id: 'par-velocidad-maxima',
    category: 'parametros',
    label: 'Velocidad máxima (km/h)',
    comfort: '170',
    luxury: '170',
  },
  {
    id: 'par-peso-vacio',
    category: 'parametros',
    label: 'Peso en vacío (kg)',
    comfort: '1785',
    luxury: '1785',
  },
  {
    id: 'par-masa-maxima',
    category: 'parametros',
    label: 'Masa máxima a plena carga (kg)',
    comfort: '2170',
    luxury: '2170',
  },
  {
    id: 'par-autonomia-cltc',
    category: 'parametros',
    label: 'Autonomía en ciclo CLTC (km)',
    comfort: '610',
    luxury: '610',
    highlight: true,
  },
  {
    id: 'par-capacidad-bateria',
    category: 'parametros',
    label: 'Capacidad de la batería (kWh)',
    comfort: '70,39',
    luxury: '70,39',
    highlight: true,
  },
  {
    id: 'par-diametro-giro',
    category: 'parametros',
    label: 'Diámetro mínimo de giro (m)',
    comfort: '11,5',
    luxury: '11,5',
  },
  {
    id: 'par-volumen-maletero',
    category: 'parametros',
    label: 'Volumen del maletero (L)',
    comfort: '450',
    luxury: '450',
    highlight: true,
  },
  {
    id: 'par-aceleracion',
    category: 'parametros',
    label: 'Tiempo de aceleración de 0 a 100 km/h (s)',
    comfort: '8,9',
    luxury: '8,9',
    highlight: true,
  },

  // =========================================================================
  // 2. PROPULSIÓN Y DIRECCIÓN (Page 2 — 11 rows)
  // =========================================================================
  {
    id: 'prop-tipo-motor',
    category: 'propulsion',
    label: 'Tipo de motor',
    comfort: 'PMSM (Motor síncrono de imanes permanentes)',
    luxury: 'PMSM (Motor síncrono de imanes permanentes)',
  },
  {
    id: 'prop-potencia-maxima',
    category: 'propulsion',
    label: 'Potencia máxima del motor (kW)',
    comfort: '165',
    luxury: '165',
    highlight: true,
  },
  {
    id: 'prop-par-maximo',
    category: 'propulsion',
    label: 'Par máximo del motor (Nm)',
    comfort: '210',
    luxury: '210',
    highlight: true,
  },
  {
    id: 'prop-carga-lenta',
    category: 'propulsion',
    label: 'Tiempo de carga lenta (h) (max 6,6 kWh)',
    comfort: '11 - 13',
    luxury: '11 - 13',
  },
  {
    id: 'prop-carga-rapida',
    category: 'propulsion',
    label: 'Tiempo de carga rápida (30-80% de batería, min)',
    comfort: '25',
    luxury: '25',
    highlight: true,
  },
  {
    id: 'prop-suspension-delantera',
    category: 'propulsion',
    label: 'Tipo de suspensión delantera',
    comfort: 'Suspensión independiente McPherson',
    luxury: 'Suspensión independiente McPherson',
  },
  {
    id: 'prop-suspension-trasera',
    category: 'propulsion',
    label: 'Tipo de suspensión trasera',
    comfort: 'Suspensión independiente multibrazo',
    luxury: 'Suspensión independiente multibrazo',
  },
  {
    id: 'prop-frenos-delanteros',
    category: 'propulsion',
    label: 'Tipo de frenos delanteros',
    comfort: 'Freno de disco ventilado',
    luxury: 'Freno de disco ventilado',
  },
  {
    id: 'prop-frenos-traseros',
    category: 'propulsion',
    label: 'Tipo de frenos traseros',
    comfort: 'Freno de disco',
    luxury: 'Freno de disco',
  },
  {
    id: 'prop-material-llantas',
    category: 'propulsion',
    label: 'Material de las llantas',
    comfort: 'Aleación de aluminio',
    luxury: 'Aleación de aluminio',
  },
  {
    id: 'prop-neumaticos',
    category: 'propulsion',
    label: 'Especificaciones de los neumáticos',
    comfort: '235/ 50 R19',
    luxury: '235/ 50 R19',
  },

  // =========================================================================
  // 3. CONTROL DE CONDUCCIÓN INTELIGENTE (Pages 2 & 3 — 19 rows)
  // =========================================================================
  {
    id: 'cond-radar-delantero',
    category: 'conduccion',
    label: 'Radar delantero',
    comfort: false,
    luxury: '• (6)',
    highlight: true,
  },
  {
    id: 'cond-radar-trasero',
    category: 'conduccion',
    label: 'Radar de estacionamiento trasero',
    comfort: '• (4)',
    luxury: '• (6)',
    highlight: true,
  },
  {
    id: 'cond-camara-reversa',
    category: 'conduccion',
    label: 'Cámara de reversa',
    comfort: true,
    luxury: false,
  },
  {
    id: 'cond-camara-360',
    category: 'conduccion',
    label: 'Cámara de visión panorámica de 360°',
    comfort: false,
    luxury: true,
    highlight: true,
  },
  {
    id: 'cond-control-crucero',
    category: 'conduccion',
    label: 'Control de crucero',
    comfort: true,
    luxury: false,
  },
  {
    id: 'cond-lka',
    category: 'conduccion',
    label: 'Asistente de mantenimiento de carril (LKA)',
    comfort: false,
    luxury: true,
  },
  {
    id: 'cond-ldw',
    category: 'conduccion',
    label: 'Advertencia de salida de carril (LDW)',
    comfort: false,
    luxury: true,
  },
  {
    id: 'cond-ldp',
    category: 'conduccion',
    label: 'Prevención de salida de carril (LDP)',
    comfort: false,
    luxury: true,
  },
  {
    id: 'cond-fcw',
    category: 'conduccion',
    label: 'Alerta de colisión frontal (FCW)',
    comfort: false,
    luxury: true,
  },
  {
    id: 'cond-aeb',
    category: 'conduccion',
    label: 'Frenado autónomo de emergencia (AEB)',
    comfort: false,
    luxury: true,
    highlight: true,
  },
  {
    id: 'cond-fsra',
    category: 'conduccion',
    label: 'Control de crucero adaptativo a velocidad completa (FSRA)',
    comfort: false,
    luxury: true,
    highlight: true,
  },
  {
    id: 'cond-ihc',
    category: 'conduccion',
    label: 'Control inteligente de luces de carretera (IHC)',
    comfort: false,
    luxury: true,
  },
  {
    id: 'cond-tja-hwa',
    category: 'conduccion',
    label: 'Asistencia en atascos y conducción en autopista (TJA/HWA)',
    comfort: false,
    luxury: true,
  },
  {
    id: 'cond-elk',
    category: 'conduccion',
    label: 'Mantenimiento de carril de emergencia (ELK)',
    comfort: false,
    luxury: true,
  },
  {
    id: 'cond-bsd',
    category: 'conduccion',
    label: 'Detección de ángulo muerto (BSD)',
    comfort: false,
    luxury: '• (2 traseros)',
    highlight: true,
  },
  {
    id: 'cond-lca',
    category: 'conduccion',
    label: 'Asistente de cambio de carril (LCA)',
    comfort: false,
    luxury: true,
  },
  {
    id: 'cond-dow-doa',
    category: 'conduccion',
    label: 'Alerta de apertura de puertas (DOW/DOA)',
    comfort: false,
    luxury: true,
  },
  {
    id: 'cond-fcta',
    category: 'conduccion',
    label: 'Alerta de tráfico cruzado frontal (FCTA)',
    comfort: false,
    luxury: true,
  },
  {
    id: 'cond-rcta',
    category: 'conduccion',
    label: 'Alerta de tráfico cruzado trasero (RCTA)',
    comfort: false,
    luxury: true,
  },

  // =========================================================================
  // 4. EQUIPAMIENTO DE SEGURIDAD (Pages 3 & 4 — 30 rows)
  // =========================================================================
  {
    id: 'seg-modo-conduccion',
    category: 'seguridad',
    label: 'Modo de conducción inteligente',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-entrada-sin-llave',
    category: 'seguridad',
    label: 'Entrada sin llave',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-arranque-sin-llave',
    category: 'seguridad',
    label: 'Arranque sin llave (por proximidad)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-llave-remota',
    category: 'seguridad',
    label: 'Llave remota',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-sensor-lluvia',
    category: 'seguridad',
    label: 'Limpiaparabrisas con sensor de lluvia',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-epb',
    category: 'seguridad',
    label: 'Freno de estacionamiento electrónico (EPB)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-abs',
    category: 'seguridad',
    label: 'Sistema de frenos antibloqueo (ABS)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-ebd',
    category: 'seguridad',
    label: 'Distribución electrónica de la fuerza de frenado (EBD)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-esc',
    category: 'seguridad',
    label: 'Sistema de control de estabilidad de la carrocería (ESC)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-eba',
    category: 'seguridad',
    label: 'Asistente de frenado de emergencia (EBA)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-tcs-asr',
    category: 'seguridad',
    label: 'Sistema de control de tracción (TCS/ ASR)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-hsa',
    category: 'seguridad',
    label: 'Asistente de arranque en pendientes (HSA)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-hdc-hda',
    category: 'seguridad',
    label: 'Asistente de descenso de pendientes (HDC/ HDA)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-eps',
    category: 'seguridad',
    label: 'Dirección asistida eléctrica (EPS)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-agarradera-delantera',
    category: 'seguridad',
    label: 'Agarradera de techo delantero',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-agarradera-trasera',
    category: 'seguridad',
    label: 'Agarradera de techo trasero',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-airbag-conductor',
    category: 'seguridad',
    label: 'Airbag del conductor',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-airbag-acompanante',
    category: 'seguridad',
    label: 'Airbag del acompañante',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-airbags-laterales',
    category: 'seguridad',
    label: 'Airbags laterales',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-airbags-cortina',
    category: 'seguridad',
    label: 'Airbags de cortina',
    comfort: false,
    luxury: true,
    highlight: true,
  },
  {
    id: 'seg-espejo-antideslumbrante',
    category: 'seguridad',
    label: 'Espejo retrovisor interior antideslumbrante manual',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-cierre-velocidad',
    category: 'seguridad',
    label: 'Cierre automático sensible a la velocidad',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-desbloqueo-colision',
    category: 'seguridad',
    label: 'Desbloqueo automático en caso de colisión',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-corte-energia-colision',
    category: 'seguridad',
    label: 'Corte automático de energía por colisión',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-vsp',
    category: 'seguridad',
    label: 'Alerta acústica de baja velocidad para peatones (VSP)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-cinturones-altura',
    category: 'seguridad',
    label: 'Cinturones de seguridad delanteros ajustables en altura',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-isofix',
    category: 'seguridad',
    label: 'Anclajes para silla infantil ISOFIX',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-bloqueo-ninos',
    category: 'seguridad',
    label: 'Bloqueo de seguridad para niños',
    comfort: true,
    luxury: true,
  },
  {
    id: 'seg-recordatorio-cinturon',
    category: 'seguridad',
    label: 'Recordatorio de cinturón de seguridad no abrochado',
    comfort: '• Delantero / • Trasero',
    luxury: '• Delantero / • Trasero',
  },
  {
    id: 'seg-presion-neumaticos',
    category: 'seguridad',
    label: 'Alerta de presión de neumáticos',
    comfort: true,
    luxury: true,
  },

  // =========================================================================
  // 5. DISEÑO DINÁMICO (Page 4 — 14 rows)
  // =========================================================================
  {
    id: 'dis-color-carroceria',
    category: 'diseno',
    label: 'Color de la carrocería',
    comfort: 'Azul Alice, Azul, Púrpura, Negro, Blanco',
    luxury: 'Azul Alice, Azul, Púrpura, Negro, Blanco',
  },
  {
    id: 'dis-faros-delanteros',
    category: 'diseno',
    label: 'Faros delanteros',
    comfort: 'LED',
    luxury: 'LED',
  },
  {
    id: 'dis-ajuste-altura-faros',
    category: 'diseno',
    label: 'Ajuste eléctrico de altura de faros',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-follow-me-home',
    category: 'diseno',
    label: 'Apagado retardado de faros (Follow me home)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-faros-automaticos',
    category: 'diseno',
    label: 'Faros automáticos',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-luces-diurnas-led',
    category: 'diseno',
    label: 'Luces de conducción diurna LED (continuas)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-retrovisores-giro',
    category: 'diseno',
    label: 'Retrovisores exteriores con luz de giro',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-retrovisores-electricos',
    category: 'diseno',
    label: 'Retrovisores exteriores ajustables eléctricamente',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-abatimiento-retrovisores',
    category: 'diseno',
    label: 'Abatimiento automático de retrovisores exteriores',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-luz-antiniebla-trasera',
    category: 'diseno',
    label: 'Luz antiniebla trasera',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-limpiaparabrisa-trasero',
    category: 'diseno',
    label: 'Limpiaparabrisa trasero',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-alza-cristales',
    category: 'diseno',
    label: 'Alza cristales eléctricos',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-alza-cristales-toque',
    category: 'diseno',
    label: 'Alza cristales eléctricos de un solo toque (4 puertas)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'dis-antipinzamiento',
    category: 'diseno',
    label: 'Sistema antipinzamiento en alza cristales',
    comfort: true,
    luxury: true,
  },

  // =========================================================================
  // 6. CONFORT Y CONVENIENCIA (Pages 4 & 5 — 22 rows)
  // =========================================================================
  {
    id: 'conf-aire-calor-residual',
    category: 'confort',
    label: 'Aire acondicionado con calefacción por calor residual',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-salida-aire-trasera',
    category: 'confort',
    label: 'Salida de aire trasera',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-desempanador-luneta',
    category: 'confort',
    label: 'Desempañador de luneta trasera',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-climatizador-bizona',
    category: 'confort',
    label: 'Climatizador automático bizona',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-filtro-pm25',
    category: 'confort',
    label: 'Filtro de aire PM 2.5',
    comfort: false,
    luxury: true,
    highlight: true,
  },
  {
    id: 'conf-ionizador',
    category: 'confort',
    label: 'Generador de iones negativos (purificador)',
    comfort: false,
    luxury: true,
    highlight: true,
  },
  {
    id: 'conf-asientos-cuero',
    category: 'confort',
    label: 'Asientos de cuero sintético',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-asiento-conductor-6pos',
    category: 'confort',
    label: 'Asiento del conductor con ajuste eléctrico de 6 posiciones',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-asiento-acompanante-4pos',
    category: 'confort',
    label: 'Asiento del acompañante con ajuste eléctrico de 4 posiciones',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-asiento-trasero-abatible',
    category: 'confort',
    label: 'Asiento trasero abatible fraccionable',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-reposabrazos-trasero',
    category: 'confort',
    label: 'Reposabrazos central trasero',
    comfort: false,
    luxury: true,
  },
  {
    id: 'conf-iluminacion-ambiental',
    category: 'confort',
    label: 'Iluminación ambiental',
    comfort: false,
    luxury: true,
    highlight: true,
  },
  {
    id: 'conf-panel-lcd',
    category: 'confort',
    label: 'Panel de instrumentos digital LCD',
    comfort: '9,2',
    luxury: '9,2',
  },
  {
    id: 'conf-pantalla-central',
    category: 'confort',
    label: 'Pantalla táctil de control central',
    comfort: '14,6',
    luxury: '14,6',
    highlight: true,
  },
  {
    id: 'conf-carga-inalambrica',
    category: 'confort',
    label: 'Carga inalámbrica para teléfono móvil',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-altavoces',
    category: 'confort',
    label: 'Número de altavoces',
    comfort: '6',
    luxury: '8',
    highlight: true,
  },
  {
    id: 'conf-volante-multifuncion',
    category: 'confort',
    label: 'Volante multifunción',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-ajuste-volante',
    category: 'confort',
    label: 'Ajuste del volante',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-parasol-espejo',
    category: 'confort',
    label: 'Parasol con espejo de cortesía e iluminación',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-llave-bluetooth',
    category: 'confort',
    label: 'Llave Bluetooth',
    comfort: true,
    luxury: true,
  },
  {
    id: 'conf-porton-electrico',
    category: 'confort',
    label: 'Portón trasero eléctrico',
    comfort: false,
    luxury: true,
    highlight: true,
  },
  {
    id: 'conf-techo-panoramico',
    category: 'confort',
    label: 'Techo panorámico',
    comfort: false,
    luxury: true,
    highlight: true,
  },

  // =========================================================================
  // 7. HERRAMIENTAS Y ACCESORIOS (Page 5 — 6 rows)
  // =========================================================================
  {
    id: 'herr-toma-12v',
    category: 'herramientas',
    label: 'Toma de corriente de 12V',
    comfort: true,
    luxury: true,
  },
  {
    id: 'herr-usb',
    category: 'herramientas',
    label: 'Interfaz USB/ Tipo-C',
    comfort: 'Delanteros: 2 / Traseros: 2',
    luxury: 'Delanteros: 2 / Traseros: 2',
  },
  {
    id: 'herr-kit-pinchazos',
    category: 'herramientas',
    label: 'Kit de reparación de pinchazos',
    comfort: false,
    luxury: true,
  },
  {
    id: 'herr-vehiculo',
    category: 'herramientas',
    label: 'Herramientas del vehículo (extintor, gato, llave de ruedas)',
    comfort: true,
    luxury: true,
  },
  {
    id: 'herr-tapa-baul',
    category: 'herramientas',
    label: 'Tapa de baúl',
    comfort: false,
    luxury: false,
  },
  {
    id: 'herr-v2l',
    category: 'herramientas',
    label: 'Descarga externa del vehículo 220V (V2L) (kW)',
    comfort: '• 6,6',
    luxury: '• 6,6',
    highlight: true,
  },
];

export function buildWhatsappHref(version: EwindVersionId, colorName: string): string {
  const versionInfo = EWIND_COMMERCIAL.versions[version];
  const message = `Hola ${EWIND_COMMERCIAL.advisorName}, vi la ficha interactiva del ${EWIND_COMMERCIAL.modelName} y me interesa consultar por la versión ${versionInfo.name} (${versionInfo.priceFormatted}) en color ${colorName}.`;
  return `https://wa.me/${EWIND_COMMERCIAL.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
