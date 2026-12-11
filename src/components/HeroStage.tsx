import React, { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  BatteryCharging,
  Camera,
  Check,
  Gauge,
  MessageCircle,
  Palette,
  Sparkles,
  Timer,
  Zap,
} from 'lucide-react';
import {
  EWIND_COLORS,
  EWIND_COMMERCIAL,
  type EwindColorOption,
  type EwindVersionId,
} from '../config/ewindSpecs';
import { AeroCanvas3D } from './AeroCanvas3D';

export interface HeroStageProps {
  selectedVersion: EwindVersionId;
  onSelectVersion: (v: EwindVersionId) => void;
  selectedColor: EwindColorOption;
  onNavigate: (id: string) => void;
  whatsappHref: string;
}

const HERO_METRICS = [
  {
    id: 'range',
    value: '610 km',
    label: 'Autonomía CLTC',
    sub: '520 NEDC · 460 WLTP',
    icon: BatteryCharging,
  },
  {
    id: 'power',
    value: '165 kW',
    label: 'Potencia (220 cv)',
    sub: '210 Nm · Motor PMSM',
    icon: Gauge,
  },
  {
    id: 'charge',
    value: '25 min',
    label: 'Carga rápida DC',
    sub: '30% a 80% de batería',
    icon: Zap,
  },
  {
    id: 'accel',
    value: '8,9 s',
    label: '0 a 100 km/h',
    sub: 'Tracción eléctrica fluida',
    icon: Timer,
  },
];

export const HeroStage: React.FC<HeroStageProps> = ({
  selectedVersion,
  onSelectVersion,
  selectedColor,
  onNavigate,
  whatsappHref,
}) => {
  const [viewMode, setViewMode] = useState<'studio' | 'street'>('studio');
  const [studioFallback, setStudioFallback] = useState<boolean>(false);

  useEffect(() => {
    setStudioFallback(false);
  }, [selectedColor.imageSrc]);

  const comfort = EWIND_COMMERCIAL.versions.comfort;
  const luxury = EWIND_COMMERCIAL.versions.luxury;
  const currentVersion = EWIND_COMMERCIAL.versions[selectedVersion];
  const heroImageSrc =
    viewMode === 'street' || studioFallback
      ? './photos/ewind-hero-street.webp'
      : selectedColor.imageSrc;

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-obsidian pb-12 pt-20 sm:pb-16 sm:pt-24 lg:pb-20 lg:pt-24"
    >
      {/* Interactive Three.js Aerodynamic WebGL Backdrop */}
      <AeroCanvas3D />

      {/* Atmospheric Vignettes & Dynamic Alice-Blue Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 18%, rgba(137, 182, 232, 0.16) 0%, rgba(56, 189, 248, 0.06) 42%, rgba(7, 9, 15, 0) 76%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Editorial & Stage Grid */}
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left / Top Editorial Column */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Eyebrow Pill */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-alice/30 bg-[#0E131F]/80 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-plasma shadow-[0_0_10px_#38BDF8]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-alice-soft">
                {EWIND_COMMERCIAL.subtitle} · 70,39 kWh LFP
              </span>
            </div>

            {/* Monumental Display Headline */}
            <div className="space-y-1.5">
              <h1 className="font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-ink sm:text-5xl xl:text-[3.5rem]">
                <span className="text-gradient-alice">JMEV EWIND</span>
              </h1>
              <p className="font-serif text-[1.65rem] italic leading-tight text-alice-soft sm:text-3xl">
                Futuro eléctrico de largo alcance.
              </p>
              <p className="pt-1 text-[15px] leading-relaxed text-ink/80 sm:text-base">
                SUV familiar de nueva generación con{' '}
                <strong className="font-semibold text-ink">610 km CLTC</strong>, carga
                rápida en <strong className="font-semibold text-ink">25 min</strong>,
                pantalla flotante de <strong className="font-semibold text-ink">14,6&quot;</strong>{' '}
                y energía externa V2L de <strong className="font-semibold text-ink">6,6 kW</strong>.
              </p>
            </div>

            {/* Mobile Vehicle Visual appears right here for instant above-the-fold impact */}
            <div className="lg:hidden">
              <VehicleHeroCard
                imageSrc={heroImageSrc}
                viewMode={viewMode}
                onChangeViewMode={(mode) => {
                  setStudioFallback(false);
                  setViewMode(mode);
                }}
                onImageError={() => setStudioFallback(true)}
                selectedColor={selectedColor}
                selectedVersion={selectedVersion}
                onNavigateColors={() => onNavigate('colores')}
              />
            </div>

            {/* Instant Interactive Comfort | Luxury Price Switcher */}
            <div className="glass-obsidian rounded-2xl p-3 sm:p-3.5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 px-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Elegí tu versión
                </span>
                <span className="inline-flex items-center whitespace-nowrap rounded-full border border-plasma/35 bg-plasma/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-plasma-bright">
                  Vigente hasta el 11/12
                </span>
              </div>

              <div
                role="group"
                aria-label="Selector de versión Comfort o Luxury"
                className="grid grid-cols-2 gap-2.5"
              >
                {([comfort, luxury] as const).map((ver) => {
                  const isSelected = selectedVersion === ver.id;
                  const isLuxury = ver.id === 'luxury';
                  return (
                    <button
                      key={ver.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSelectVersion(ver.id)}
                      className={`relative flex min-h-[72px] flex-col items-start justify-between rounded-xl p-3 text-left transition-all duration-200 ${
                        isSelected
                          ? 'glow-border-plasma bg-gradient-to-br from-plasma/20 via-alice/12 to-[#0E131F]/95 text-ink'
                          : 'border border-white/10 bg-[#0B0F1A]/75 text-ink-muted hover:border-alice/35 hover:text-ink'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="font-display text-sm font-bold tracking-wide text-ink sm:text-[15px]">
                          {ver.name}
                        </span>
                        {isSelected ? (
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-plasma/25 text-plasma-bright">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        ) : isLuxury ? (
                          <span className="rounded-full border border-alice/30 bg-alice/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-alice-soft">
                            Top
                          </span>
                        ) : null}
                      </div>
                      <span className="mt-1 font-mono text-lg font-bold tracking-tight text-ink sm:text-xl">
                        {ver.priceFormatted}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Version Key Feature Strip */}
              <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-white/10 bg-[#07090F]/70 px-3 py-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-plasma-bright" />
                <p className="text-[13px] leading-snug text-ink/90 sm:text-sm">
                  <span className="font-semibold text-alice-soft">
                    {currentVersion.name}:
                  </span>{' '}
                  {currentVersion.tagline}
                </p>
              </div>

              {/* Compact Price Variation & Legal Disclaimer Directly Under Price */}
              <p className="mt-2.5 px-1 text-[11px] leading-relaxed text-ink-muted">
                {EWIND_COMMERCIAL.priceNote} {EWIND_COMMERCIAL.legalDisclaimer}
              </p>
            </div>

            {/* High-Impact Thumb-Friendly CTA Buttons */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl border border-emerald-400/50 bg-gradient-to-r from-emerald-500/25 via-teal-500/25 to-plasma/30 px-4 py-2.5 text-left text-[15px] font-semibold text-ink shadow-[0_0_28px_-6px_rgba(52,211,153,0.65)] transition-all duration-200 hover:border-emerald-300/80 hover:brightness-110"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-emerald-300" />
                <span className="leading-tight">
                  <span className="block">Consultar con {EWIND_COMMERCIAL.advisorName}</span>
                  <span className="block whitespace-nowrap font-mono text-xs font-medium text-emerald-200">
                    WhatsApp · {EWIND_COMMERCIAL.whatsappDisplay}
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('autonomia')}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border border-alice/35 bg-[#151C2C]/85 px-5 py-3 text-[15px] font-semibold text-ink shadow-obsidian-card transition-all duration-200 hover:border-plasma/60 hover:bg-alice/15"
              >
                <Zap className="h-4 w-4 text-plasma-bright" />
                <span>Simular Autonomía</span>
                <ArrowDownRight className="h-4 w-4 text-alice-soft" />
              </button>
            </div>
          </div>

          {/* Desktop Vehicle Visual Stage */}
          <div className="hidden lg:col-span-7 lg:block">
            <VehicleHeroCard
              imageSrc={heroImageSrc}
              viewMode={viewMode}
              onChangeViewMode={(mode) => {
                setStudioFallback(false);
                setViewMode(mode);
              }}
              onImageError={() => setStudioFallback(true)}
              selectedColor={selectedColor}
              selectedVersion={selectedVersion}
              onNavigateColors={() => onNavigate('colores')}
            />
          </div>
        </div>

        {/* Big Glowing Kinetic Metrics Strip */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 lg:mt-11 lg:grid-cols-4 lg:gap-4">
          {HERO_METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.id}
                className="glass-card group relative overflow-hidden rounded-2xl p-4 transition-all duration-200 hover:border-plasma/40 sm:p-5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-plasma/65 to-transparent"
                />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    {metric.label}
                  </span>
                  <Icon className="h-4 w-4 text-plasma-bright" />
                </div>
                <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-alice-soft/90 sm:text-[13px]">
                  {metric.sub}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface VehicleHeroCardProps {
  imageSrc: string;
  viewMode: 'studio' | 'street';
  onChangeViewMode: (mode: 'studio' | 'street') => void;
  onImageError: () => void;
  selectedColor: EwindColorOption;
  selectedVersion: EwindVersionId;
  onNavigateColors: () => void;
}

const VehicleHeroCard: React.FC<VehicleHeroCardProps> = ({
  imageSrc,
  viewMode,
  onChangeViewMode,
  onImageError,
  selectedColor,
  selectedVersion,
  onNavigateColors,
}) => {
  const activeVersion = EWIND_COMMERCIAL.versions[selectedVersion];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-alice/25 bg-[#0A0E18]/90 shadow-[0_28px_64px_-22px_rgba(0,0,0,0.9),0_0_48px_-18px_rgba(137,182,232,0.38)]">
      {/* Dynamic Alice-Blue / Selected Color Radial Studio Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 opacity-55 blur-2xl transition-all duration-500"
        style={{
          background: `radial-gradient(circle at 52% 42%, ${selectedColor.glowHex}55 0%, rgba(56,189,248,0.12) 44%, rgba(7,9,15,0) 74%)`,
        }}
      />

      {/* Top Overlay Controls: Version Badge + Studio/Street Toggle */}
      <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#07090F]/80 px-3 py-1.5 backdrop-blur-md">
          <span
            className="h-2.5 w-2.5 rounded-full border border-white/40"
            style={{ backgroundColor: selectedColor.swatchHex }}
          />
          <span className="font-mono text-[11px] font-medium text-ink">
            {activeVersion.name} · {activeVersion.priceFormatted}
          </span>
        </div>

        <div
          role="group"
          aria-label="Modo de vista del vehículo"
          className="inline-flex rounded-full border border-white/15 bg-[#07090F]/85 p-1 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => onChangeViewMode('studio')}
            className={`inline-flex min-h-[32px] items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-all duration-200 ${
              viewMode === 'studio'
                ? 'bg-plasma/25 text-ink shadow-[inset_0_0_0_1px_rgba(56,189,248,0.5)]'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            Estudio
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('street')}
            className={`inline-flex min-h-[32px] items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-all duration-200 ${
              viewMode === 'street'
                ? 'bg-plasma/25 text-ink shadow-[inset_0_0_0_1px_rgba(56,189,248,0.5)]'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Camera className="h-3 w-3" />
            Real
          </button>
        </div>
      </div>

      {/* Main 16:10 Full-Bleed Vehicle Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={imageSrc}
          alt={`JMEV EWIND ${activeVersion.name} color ${selectedColor.name}`}
          onError={onImageError}
          className="h-full w-full object-cover transition-opacity duration-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07090F] via-[#07090F]/55 to-transparent"
        />
      </div>

      {/* Bottom Interactive Telemetry Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0A0E18]/92 px-4 py-3">
        <div className="flex items-center gap-2 text-xs text-ink/90 sm:text-[13px]">
          <span className="font-mono text-alice-soft">Color:</span>
          <span className="font-semibold text-ink">{selectedColor.name}</span>
          <span className="hidden text-ink-faint sm:inline">·</span>
          <span className="hidden text-ink-muted sm:inline">Llantas 19&quot; · LED continuo</span>
        </div>

        <button
          type="button"
          onClick={onNavigateColors}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-alice/30 bg-alice/10 px-3 py-1 text-xs font-semibold text-alice-soft transition-colors duration-200 hover:border-plasma/60 hover:text-ink"
        >
          <Palette className="h-3.5 w-3.5" />
          <span>{EWIND_COLORS.length} colores</span>
        </button>
      </div>
    </div>
  );
};
