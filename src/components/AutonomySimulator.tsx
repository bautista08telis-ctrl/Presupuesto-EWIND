import React, { useEffect, useMemo, useState } from 'react';
import {
  BatteryCharging,
  Car,
  Check,
  Clock,
  Coffee,
  Flame,
  Home,
  Info,
  Laptop,
  MapPin,
  Pause,
  Play,
  PlugZap,
  Projector,
  Refrigerator,
  Route,
  ShieldCheck,
  Snowflake,
  Sun,
  Wind,
  Zap,
} from 'lucide-react';
import {
  EWIND_COMMERCIAL,
  URUGUAY_ROUTES,
  V2L_APPLIANCES,
} from '../config/ewindSpecs';

type DrivingProfile = 'ciudad' | 'mixto' | 'ruta';
type ClimateProfile = 'eco' | 'intenso';
type StandardTab = 'real' | 'wltp' | 'nedc' | 'cltc';
type ChargeTab = 'rapida' | 'lenta';

const BATTERY_KWH = 70.39;
const CLTC_KM = 610;
const NEDC_KM = 520;
const WLTP_KM = 460;
const V2L_MAX_WATTS = 6600;

const REAL_RANGE_MATRIX: Record<DrivingProfile, Record<ClimateProfile, number>> = {
  ciudad: { eco: 460, intenso: 415 },
  mixto: { eco: 430, intenso: 385 },
  ruta: { eco: 380, intenso: 345 },
};

const DRIVING_OPTIONS: Array<{
  id: DrivingProfile;
  label: string;
  sub: string;
}> = [
  { id: 'ciudad', label: 'Ciudad', sub: 'Regeneración máx.' },
  { id: 'mixto', label: 'Mixto', sub: 'Urbano + ruta' },
  { id: 'ruta', label: 'Ruta 110 km/h', sub: 'Crucero sostenido' },
];

const CLIMATE_OPTIONS: Array<{
  id: ClimateProfile;
  label: string;
  sub: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'eco', label: 'Eco / Templado', sub: 'Clima moderado', icon: Sun },
  {
    id: 'intenso',
    label: 'A/C o Calefacción intensa',
    sub: 'Verano / Invierno',
    icon: Snowflake,
  },
];

function getApplianceIcon(id: string): React.FC<{ className?: string }> {
  switch (id) {
    case 'cafetera':
      return Coffee;
    case 'heladera':
      return Refrigerator;
    case 'oficina':
      return Laptop;
    case 'proyector':
      return Projector;
    case 'parrilla':
      return Flame;
    default:
      return Home;
  }
}

export const AutonomySimulator: React.FC = () => {
  const [driving, setDriving] = useState<DrivingProfile>('mixto');
  const [climate, setClimate] = useState<ClimateProfile>('eco');
  const [activeStandard, setActiveStandard] = useState<StandardTab>('real');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('punta-del-este');

  // Charging simulator state
  const [chargeTab, setChargeTab] = useState<ChargeTab>('rapida');
  const [fastMinutes, setFastMinutes] = useState<number>(25);
  const [isSimulatingCharge, setIsSimulatingCharge] = useState<boolean>(false);

  // V2L power station state
  const [activeAppliances, setActiveAppliances] = useState<string[]>([
    'cafetera',
    'heladera',
    'oficina',
  ]);

  const realRangeKm = REAL_RANGE_MATRIX[driving][climate];
  const realConsumption = ((BATTERY_KWH / realRangeKm) * 100).toFixed(1).replace('.', ',');

  const displayRangeKm =
    activeStandard === 'cltc'
      ? CLTC_KM
      : activeStandard === 'nedc'
        ? NEDC_KM
        : activeStandard === 'wltp'
          ? WLTP_KM
          : realRangeKm;

  const displayStandardMeta = useMemo(() => {
    if (activeStandard === 'cltc') {
      return {
        badge: 'Homologación CLTC',
        prefix: '',
        caption: 'Autonomía mixta oficial homologada en ciclo CLTC (610 km).',
      };
    }
    if (activeStandard === 'nedc') {
      return {
        badge: 'Homologación NEDC',
        prefix: '',
        caption: 'Autonomía mixta oficial homologada en ciclo NEDC (520 km).',
      };
    }
    if (activeStandard === 'wltp') {
      return {
        badge: 'Homologación WLTP',
        prefix: '',
        caption: 'Autonomía mixta oficial homologada en ciclo WLTP (460 km).',
      };
    }
    return {
      badge: 'Uso Real Estimado',
      prefix: '~',
      caption: `Consumo est. ${realConsumption} kWh/100 km · Base usada para tus viajes en Uruguay.`,
    };
  }, [activeStandard, realConsumption]);

  // SVG semicircular arc calculations
  const gaugeRadius = 86;
  const semiCircumference = Math.PI * gaugeRadius;
  const activeRatio = Math.min(displayRangeKm / CLTC_KM, 1);
  const dashOffset = semiCircumference * (1 - activeRatio);

  // Fast charge simulation timer
  useEffect(() => {
    if (!isSimulatingCharge) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFastMinutes(25);
      setIsSimulatingCharge(false);
      return;
    }

    const interval = window.setInterval(() => {
      setFastMinutes((prev) => {
        if (prev >= 25) {
          setIsSimulatingCharge(false);
          return 25;
        }
        return prev + 1;
      });
    }, 120);

    return () => window.clearInterval(interval);
  }, [isSimulatingCharge]);

  const fastChargePct = Math.round(30 + (fastMinutes / 25) * 50);
  const fastAddedKwh = ((fastMinutes / 25) * (BATTERY_KWH * 0.5))
    .toFixed(1)
    .replace('.', ',');
  const fastAddedRealKm = Math.round((fastMinutes / 25) * realRangeKm * 0.5);

  const toggleFastSimulation = () => {
    if (isSimulatingCharge) {
      setIsSimulatingCharge(false);
      return;
    }
    if (fastMinutes >= 25) {
      setFastMinutes(0);
    }
    setIsSimulatingCharge(true);
  };

  // V2L calculations
  const toggleAppliance = (id: string) => {
    setActiveAppliances((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalWatts = useMemo(
    () =>
      V2L_APPLIANCES.filter((item) => activeAppliances.includes(item.id)).reduce(
        (sum, item) => sum + item.watts,
        0
      ),
    [activeAppliances]
  );

  const v2lLoadPct = Math.min(Math.round((totalWatts / V2L_MAX_WATTS) * 100), 100);
  const v2lRemainingWatts = Math.max(V2L_MAX_WATTS - totalWatts, 0);
  const v2lHoursAt50Pct =
    totalWatts > 0 ? Math.max(1, Math.round((BATTERY_KWH * 500) / totalWatts)) : 0;

  return (
    <section
      id="autonomia"
      className="relative overflow-hidden border-t border-white/10 bg-[#080B12] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(56, 189, 248, 0.14) 0%, rgba(137, 182, 232, 0.04) 45%, rgba(8, 11, 18, 0) 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-plasma/35 bg-plasma/10 px-3.5 py-1.5">
            <Zap className="h-3.5 w-3.5 text-plasma-bright" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-plasma-bright">
              Autonomía Real · Carga · V2L 6,6 kW
            </span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            610 km en ficha.{' '}
            <span className="text-gradient-alice">Transparencia total en ruta.</span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/80 sm:text-base">
            Batería LFP de <strong className="text-ink">70,39 kWh</strong> pensada para
            viajar sin ansiedad. Simulá tu estilo de manejo y comprobá qué destinos de
            Uruguay hacés ida y vuelta sin detenerte a cargar.
          </p>
        </div>

        {/* PART 1: Transparent Standard Switcher + Honest Real-World Gauge */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Gauge & 3-Standard Comparison Card */}
          <div className="glass-obsidian glow-border rounded-3xl p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-alice-soft">
                Comparador transparente de ciclos
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Estimación honesta
              </span>
            </div>

            {/* Interactive SVG Semi-Circular Arc Gauge */}
            <div className="mt-4 flex flex-col items-center">
              <div className="relative w-full max-w-[300px]">
                <svg
                  viewBox="0 0 220 128"
                  className="w-full overflow-visible"
                  role="img"
                  aria-label={`Autonomía estimada ${displayStandardMeta.prefix}${displayRangeKm} kilómetros en ${displayStandardMeta.badge}`}
                >
                  <defs>
                    <linearGradient id="ewindRangeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#89B6E8" />
                      <stop offset="60%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#34D399" />
                    </linearGradient>
                  </defs>
                  {/* Full CLTC 610 km reference track */}
                  <path
                    d="M 24 112 A 86 86 0 0 1 196 112"
                    fill="none"
                    stroke="rgba(137, 182, 232, 0.18)"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  {/* Active illuminated arc */}
                  <path
                    d="M 24 112 A 86 86 0 0 1 196 112"
                    fill="none"
                    stroke="url(#ewindRangeGrad)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={semiCircumference}
                    strokeDashoffset={dashOffset}
                    style={{ transition: 'stroke-dashoffset 420ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                  />
                  {/* Scale endpoints */}
                  <text
                    x="18"
                    y="126"
                    fill="#8B9BB6"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    0
                  </text>
                  <text
                    x="176"
                    y="126"
                    fill="#89B6E8"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    610 km
                  </text>
                </svg>

                {/* Center Digital Readout */}
                <div className="absolute inset-x-0 bottom-2 flex flex-col items-center text-center">
                  <span className="rounded-full border border-plasma/35 bg-plasma/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plasma-bright">
                    {displayStandardMeta.badge}
                  </span>
                  <p className="mt-1 flex items-baseline justify-center font-display text-4xl font-extrabold leading-none tracking-tight text-ink sm:text-5xl">
                    {displayStandardMeta.prefix && (
                      <span className="mr-0.5 font-mono text-3xl font-semibold text-alice-soft sm:text-4xl">
                        {displayStandardMeta.prefix}
                      </span>
                    )}
                    <span>{displayRangeKm}</span>
                    <span className="ml-1 font-mono text-lg font-semibold text-alice-soft">
                      km
                    </span>
                  </p>
                </div>
              </div>

              <p className="mt-2 max-w-md text-center text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                {displayStandardMeta.caption}
              </p>
            </div>

            {/* 4 Tappable Benchmark Standard Cards (CLTC, NEDC, WLTP, Real) */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                {
                  id: 'cltc' as const,
                  title: 'CLTC',
                  sub: 'Oficial',
                  value: `${CLTC_KM} km`,
                  pct: 100,
                },
                {
                  id: 'nedc' as const,
                  title: 'NEDC',
                  sub: 'Oficial',
                  value: `${NEDC_KM} km`,
                  pct: Math.round((NEDC_KM / CLTC_KM) * 100),
                },
                {
                  id: 'wltp' as const,
                  title: 'WLTP',
                  sub: 'Oficial',
                  value: `${WLTP_KM} km`,
                  pct: Math.round((WLTP_KM / CLTC_KM) * 100),
                },
                {
                  id: 'real' as const,
                  title: 'Uso Real',
                  sub: 'Tu perfil',
                  value: `~${realRangeKm} km`,
                  pct: Math.round((realRangeKm / CLTC_KM) * 100),
                },
              ].map((std) => {
                const isSelected = activeStandard === std.id;
                return (
                  <button
                    key={std.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveStandard(std.id)}
                    className={`flex min-h-[84px] flex-col justify-between rounded-2xl p-3 text-left transition-all duration-200 ${
                      isSelected
                        ? 'glow-border-plasma bg-plasma/15 text-ink'
                        : 'border border-white/10 bg-[#0B0F1A]/80 text-ink-muted hover:border-alice/35 hover:text-ink'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-xs font-semibold text-ink">{std.title}</p>
                        <span className="text-[10px] text-ink-muted">{std.sub}</span>
                      </div>
                      <p className="mt-1 whitespace-nowrap font-mono text-base font-bold text-ink">
                        {std.value}
                      </p>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          std.id === 'real'
                            ? 'bg-gradient-to-r from-plasma to-emerald-400'
                            : 'bg-alice/75'
                        }`}
                        style={{ width: `${std.pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Real-World Driving & Climate Controls + Honest Disclaimer */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="glass-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Car className="h-4 w-4 text-plasma-bright" />
                <h3 className="font-display text-lg font-bold text-ink">
                  Ajustá tu manejo real
                </h3>
              </div>
              <p className="mt-1 text-sm text-ink-muted">
                Tocá las condiciones reales y mirá cómo responde la batería de 70,39 kWh.
              </p>

              {/* Tipo de Manejo */}
              <div className="mt-4">
                <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-alice-soft">
                  1. Tipo de manejo
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {DRIVING_OPTIONS.map((opt) => {
                    const isSelected = driving === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setDriving(opt.id);
                          setActiveStandard('real');
                        }}
                        className={`flex min-h-[58px] flex-col items-start justify-center rounded-xl px-2.5 py-2 text-left transition-all duration-200 ${
                          isSelected
                            ? 'border border-plasma/60 bg-plasma/20 text-ink shadow-[0_0_18px_-6px_rgba(56,189,248,0.65)]'
                            : 'border border-white/10 bg-[#0B0F1A]/85 text-ink-muted hover:border-alice/35 hover:text-ink'
                        }`}
                      >
                        <span className="text-xs font-semibold leading-tight text-ink sm:text-[13px]">
                          {opt.label}
                        </span>
                        <span className="mt-0.5 text-[10px] leading-tight text-ink-muted">
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Climatización */}
              <div className="mt-4">
                <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-alice-soft">
                  2. Climatización
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {CLIMATE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const isSelected = climate === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setClimate(opt.id);
                          setActiveStandard('real');
                        }}
                        className={`flex min-h-[54px] items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-all duration-200 ${
                          isSelected
                            ? 'border border-plasma/60 bg-plasma/20 text-ink shadow-[0_0_18px_-6px_rgba(56,189,248,0.65)]'
                            : 'border border-white/10 bg-[#0B0F1A]/85 text-ink-muted hover:border-alice/35 hover:text-ink'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-plasma-bright' : 'text-ink-muted'
                          }`}
                        />
                        <div>
                          <p className="text-xs font-semibold leading-tight text-ink sm:text-[13px]">
                            {opt.label}
                          </p>
                          <p className="text-[11px] text-ink-muted">{opt.sub}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Real-World Summary Strip */}
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                    Resultado real estimado
                  </p>
                  <p className="text-xs text-ink/90">
                    Rango real típico: 345–460 km según perfil
                  </p>
                </div>
                <span className="font-mono text-2xl font-bold text-ink">
                  ~{realRangeKm} km
                </span>
              </div>
            </div>

            {/* Honest Autonomy Disclaimer Callout */}
            <div className="flex items-start gap-3 rounded-2xl border border-alice/25 bg-[#0E131F]/85 p-4">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-alice" />
              <p className="text-xs leading-relaxed text-ink/85 sm:text-[13px]">
                {EWIND_COMMERCIAL.autonomyDisclaimer}
              </p>
            </div>
          </div>
        </div>

        {/* PART 2: Uruguay Real-Trip Reach Cards */}
        <div className="mt-10 sm:mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-alice-soft">
                <Route className="h-3.5 w-3.5 text-plasma-bright" />
                <span>Destinos reales desde Montevideo</span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                ¿Hasta dónde llegás sin cargar?
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E131F] px-3.5 py-1.5 text-xs text-ink/90">
              <Wind className="h-3.5 w-3.5 text-plasma-bright" />
              <span>
                Calculado sobre uso real:{' '}
                <strong className="font-mono text-plasma-bright">~{realRangeKm} km</strong>
              </span>
            </div>
          </div>

          <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 lg:gap-4">
            {URUGUAY_ROUTES.map((route) => {
              const canRoundTrip = route.roundTripKm <= realRangeKm;
              const remainingRoundPct = Math.max(
                0,
                Math.round(((realRangeKm - route.roundTripKm) / realRangeKm) * 100)
              );
              const remainingOneWayPct = Math.max(
                0,
                Math.round(((realRangeKm - route.distanceKm) / realRangeKm) * 100)
              );
              const barPct = canRoundTrip ? remainingRoundPct : remainingOneWayPct;
              const isSelected = selectedRouteId === route.id;

              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => setSelectedRouteId(route.id)}
                  aria-pressed={isSelected}
                  className={`flex min-w-[278px] shrink-0 snap-start flex-col justify-between rounded-2xl p-4 text-left transition-all duration-200 sm:min-w-0 ${
                    isSelected
                      ? 'glow-border-plasma bg-[#121A2C]/95'
                      : 'glass-card hover:border-alice/35'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                          <MapPin className="h-3 w-3 text-alice" />
                          {route.origin} ↔
                        </p>
                        <h4 className="mt-0.5 font-display text-lg font-bold text-ink">
                          {route.destination}
                        </h4>
                      </div>
                      <span className="shrink-0 rounded-lg border border-white/10 bg-[#07090F]/80 px-2 py-1 font-mono text-xs font-semibold text-alice-soft">
                        {route.roundTripKm} km
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-ink-muted">
                      {route.tag} · Ida {route.distanceKm} km
                    </p>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      {canRoundTrip ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                          <Check className="h-3 w-3" />
                          Ida y vuelta sin cargar
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                          <Zap className="h-3 w-3" />
                          1 carga rápida (25 min)
                        </span>
                      )}

                      <span className="font-mono text-xs font-bold text-ink">
                        {barPct}%
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          canRoundTrip
                            ? 'bg-gradient-to-r from-plasma to-emerald-400'
                            : 'bg-gradient-to-r from-amber-400 to-plasma'
                        }`}
                        style={{ width: `${Math.max(barPct, 8)}%` }}
                      />
                    </div>

                    <p className="text-[11px] text-ink-muted">
                      {canRoundTrip
                        ? `Regresás a ${route.origin} con ~${remainingRoundPct}% de batería restante.`
                        : `Llegás directo con ~${remainingOneWayPct}% de batería; 25 min en cargador rápido para volver sobrado.`}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* PART 3 & PART 4: Charging Simulator + V2L 6,6 kW Power Station */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-12 lg:gap-6">
          {/* Interactive Fast & Slow Charging Card */}
          <div className="glass-obsidian rounded-3xl p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BatteryCharging className="h-5 w-5 text-plasma-bright" />
                <h3 className="font-display text-xl font-bold text-ink">
                  Carga Inteligente
                </h3>
              </div>
              <span className="font-mono text-xs text-alice-soft">70,39 kWh LFP</span>
            </div>

            {/* Mode Switcher */}
            <div
              role="tablist"
              aria-label="Tipo de carga"
              className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-[#07090F]/80 p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={chargeTab === 'rapida'}
                onClick={() => setChargeTab('rapida')}
                className={`min-h-[44px] rounded-xl px-3 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  chargeTab === 'rapida'
                    ? 'bg-plasma/25 text-ink shadow-[inset_0_0_0_1px_rgba(56,189,248,0.5)]'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Rápida · 25 min
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chargeTab === 'lenta'}
                onClick={() => {
                  setIsSimulatingCharge(false);
                  setChargeTab('lenta');
                }}
                className={`min-h-[44px] rounded-xl px-3 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  chargeTab === 'lenta'
                    ? 'bg-plasma/25 text-ink shadow-[inset_0_0_0_1px_rgba(56,189,248,0.5)]'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Hogar · 11–13 h
              </button>
            </div>

            {chargeTab === 'rapida' ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-[#0A0F1B]/90 p-4">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-alice-soft">
                        Nivel de batería (30% → 80%)
                      </p>
                      <p className="mt-1 font-display text-3xl font-extrabold text-ink">
                        {fastChargePct}%
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm font-bold text-plasma-bright">
                        {fastMinutes} min
                      </p>
                      <p className="text-xs text-emerald-300">
                        +{fastAddedRealKm} km reales
                      </p>
                    </div>
                  </div>

                  {/* Animated Battery Bar */}
                  <div className="relative mt-4 h-5 w-full overflow-hidden rounded-full border border-white/15 bg-[#07090F]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-alice via-plasma to-emerald-400 transition-all duration-200"
                      style={{ width: `${fastChargePct}%` }}
                    />
                    <span className="absolute inset-y-0 left-[30%] w-px bg-white/35" />
                    <span className="absolute inset-y-0 left-[80%] w-px bg-emerald-300/70" />
                  </div>

                  <div className="mt-1.5 flex justify-between font-mono text-[10px] text-ink-muted">
                    <span>0%</span>
                    <span className="text-alice-soft">30% inicio</span>
                    <span className="text-emerald-300">80% en 25 min</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* Slider + Play Control */}
                <div>
                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <label htmlFor="fast-charge-range">
                      Deslizá el tiempo de carga rápida
                    </label>
                    <span className="font-mono text-ink">+{fastAddedKwh} kWh</span>
                  </div>
                  <input
                    id="fast-charge-range"
                    type="range"
                    min={0}
                    max={25}
                    step={1}
                    value={fastMinutes}
                    onChange={(e) => {
                      setIsSimulatingCharge(false);
                      setFastMinutes(Number(e.target.value));
                    }}
                    className="mt-1 w-full"
                    aria-label="Minutos de carga rápida de 0 a 25"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleFastSimulation}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-plasma/50 bg-plasma/20 px-4 text-sm font-semibold text-ink transition-all duration-200 hover:bg-plasma/30"
                  >
                    {isSimulatingCharge ? (
                      <>
                        <Pause className="h-4 w-4 text-plasma-bright" />
                        <span>Pausar</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 text-plasma-bright" />
                        <span>Simular 25 min</span>
                      </>
                    )}
                  </button>

                  {[0, 12, 25].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setIsSimulatingCharge(false);
                        setFastMinutes(preset);
                      }}
                      className={`min-h-[44px] rounded-xl border px-3 font-mono text-xs font-semibold transition-colors duration-200 ${
                        fastMinutes === preset
                          ? 'border-alice/60 bg-alice/20 text-ink'
                          : 'border-white/10 bg-[#0B0F1A] text-ink-muted hover:text-ink'
                      }`}
                    >
                      {preset}m
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-[#0A0F1B]/90 p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-alice-soft">
                      <Clock className="h-4 w-4 text-plasma-bright" />
                      Carga doméstica nocturna
                    </span>
                    <span className="rounded-full border border-alice/35 bg-alice/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-ink">
                      máx. 6,6 kW
                    </span>
                  </div>
                  <p className="mt-3 font-display text-3xl font-extrabold text-ink">
                    11 – 13 horas
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    Enchufalo al llegar a casa y amanecé todos los días con el 100% de la
                    batería lista para toda la semana.
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl border border-white/10 bg-[#07090F]/80 p-2.5">
                      <p className="font-mono text-[10px] text-ink-muted">22:00 h</p>
                      <p className="mt-0.5 text-xs font-semibold text-ink">Enchufás</p>
                    </div>
                    <div className="rounded-xl border border-plasma/30 bg-plasma/10 p-2.5">
                      <p className="font-mono text-[10px] text-plasma-bright">6,6 kW AC</p>
                      <p className="mt-0.5 text-xs font-semibold text-ink">Tarifa noche</p>
                    </div>
                    <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-2.5">
                      <p className="font-mono text-[10px] text-emerald-300">09:00 h</p>
                      <p className="mt-0.5 text-xs font-semibold text-ink">100% listo</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Interactive V2L 220V (6,6 kW) Power Station */}
          <div className="glass-obsidian glow-border rounded-3xl p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-plasma-bright">
                  <PlugZap className="h-4 w-4" />
                  <span>Descarga Externa 220V (V2L) de serie</span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
                  Tu SUV es una central eléctrica de 6,6 kW
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Tocá equipos para conectarlos al JMEV EWIND y probá sus{' '}
                  <strong className="text-ink">6.600 W</strong> reales en simultáneo.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveAppliances(V2L_APPLIANCES.map((a) => a.id))}
                  className="min-h-[40px] rounded-xl border border-alice/30 bg-alice/10 px-3 text-xs font-semibold text-alice-soft transition-colors duration-200 hover:border-plasma/60 hover:text-ink"
                >
                  Encender todos
                </button>
                <button
                  type="button"
                  onClick={() => setActiveAppliances([])}
                  className="min-h-[40px] rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-semibold text-ink-muted transition-colors duration-200 hover:text-ink"
                >
                  Limpiar
                </button>
              </div>
            </div>

            {/* Live V2L Wattage Meter */}
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#07090F]/85 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono text-2xl font-bold text-ink sm:text-3xl">
                    {totalWatts.toLocaleString('es-UY')} W
                  </span>
                  <span className="ml-2 font-mono text-xs text-ink-muted">
                    / 6.600 W disponibles ({v2lLoadPct}%)
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-emerald-300">
                  {totalWatts > 0
                    ? `~${v2lHoursAt50Pct} h usando solo 50% de batería`
                    : 'Seleccioná equipos abajo'}
                </span>
              </div>

              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-alice via-plasma to-emerald-400 transition-all duration-300"
                  style={{ width: `${Math.max(v2lLoadPct, totalWatts > 0 ? 4 : 0)}%` }}
                />
              </div>

              <p className="mt-2 text-xs text-ink-muted">
                Capacidad libre restante:{' '}
                <strong className="font-mono text-alice-soft">
                  {v2lRemainingWatts.toLocaleString('es-UY')} W
                </strong>{' '}
                (incluso con los 6 equipos activos a la vez, el EWIND sigue sobrado).
              </p>
            </div>

            {/* Interactive V2L Appliances Grid */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {V2L_APPLIANCES.map((appliance) => {
                const Icon = getApplianceIcon(appliance.id);
                const isOn = activeAppliances.includes(appliance.id);
                return (
                  <button
                    key={appliance.id}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => toggleAppliance(appliance.id)}
                    className={`flex min-h-[72px] items-start gap-3 rounded-2xl p-3 text-left transition-all duration-200 ${
                      isOn
                        ? 'border border-plasma/55 bg-plasma/15 shadow-[0_0_20px_-8px_rgba(56,189,248,0.65)]'
                        : 'border border-white/10 bg-[#0B0F1A]/80 hover:border-alice/35'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                        isOn
                          ? 'border-plasma/50 bg-plasma/25 text-plasma-bright'
                          : 'border-white/10 bg-white/5 text-ink-muted'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold text-ink">
                          {appliance.name}
                        </span>
                        <span
                          className={`shrink-0 font-mono text-xs font-bold ${
                            isOn ? 'text-plasma-bright' : 'text-ink-muted'
                          }`}
                        >
                          {appliance.watts} W
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-ink-muted">
                        {appliance.note}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
