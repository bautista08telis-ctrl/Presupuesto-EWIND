import React, { useRef } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Disc,
  Layers,
  MessageCircle,
  Palette,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  EWIND_COLORS,
  EWIND_COMMERCIAL,
  type EwindColorOption,
  type EwindVersionId,
} from '../config/ewindSpecs';

export interface ColorStudioProps {
  selectedColor: EwindColorOption;
  onSelectColor: (c: EwindColorOption) => void;
  selectedVersion: EwindVersionId;
  whatsappHref: string;
}

const EXTERIOR_HIGHLIGHTS = [
  {
    id: 'wheels',
    icon: Disc,
    title: 'Llantas 19" Aleación',
    detail: 'Aleación de aluminio · 235/50 R19',
  },
  {
    id: 'lights',
    icon: Sun,
    title: 'Firma LED Continua',
    detail: 'Luces diurnas LED continuas + faros automáticos',
  },
  {
    id: 'body',
    icon: Layers,
    title: 'Silueta SUV Aerodinámica',
    detail: '4640 × 1870 × 1685 mm · Manijas integradas',
  },
];

export const ColorStudio: React.FC<ColorStudioProps> = ({
  selectedColor,
  onSelectColor,
  selectedVersion,
  whatsappHref,
}) => {
  const touchStartX = useRef<number | null>(null);
  const activeIndex = Math.max(
    0,
    EWIND_COLORS.findIndex((c) => c.id === selectedColor.id)
  );
  const versionMeta = EWIND_COMMERCIAL.versions[selectedVersion];

  const handleStep = (delta: number) => {
    const nextIdx = (activeIndex + delta + EWIND_COLORS.length) % EWIND_COLORS.length;
    onSelectColor(EWIND_COLORS[nextIdx]);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      handleStep(diff < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="colores"
      className="relative overflow-hidden border-t border-white/10 bg-obsidian py-14 sm:py-20 lg:py-24"
    >
      {/* Dynamic Ambient Studio Glow Tinted With Selected Color */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 68% 55% at 50% 38%, ${selectedColor.glowHex}26 0%, rgba(7, 9, 15, 0) 72%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-alice/30 bg-alice/10 px-3.5 py-1.5">
              <Palette className="h-3.5 w-3.5 text-alice-soft" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-alice-soft">
                Estudio de Color Oficial · 5 Tonos
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Elegí la presencia de tu{' '}
              <span className="text-gradient-alice">EWIND.</span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink/80 sm:text-base">
              Cinco acabados oficiales de fábrica sobre carrocería SUV, llantas de
              aleación de aluminio de 19&quot; y firma lumínica LED continua.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-white/10 bg-[#0E131F]/90 px-4 py-2.5">
            <span
              className="h-3.5 w-3.5 rounded-full border border-white/40 shadow-sm"
              style={{
                backgroundColor: selectedColor.swatchHex,
                boxShadow: `0 0 12px ${selectedColor.glowHex}`,
              }}
            />
            <span className="font-mono text-xs text-ink-muted">Seleccionado:</span>
            <span className="font-display text-sm font-bold text-ink">
              {selectedColor.name}
            </span>
          </div>
        </div>

        {/* Main Futuristic Dark Studio Frame */}
        <div className="mt-7 overflow-hidden rounded-3xl border border-white/12 bg-[#0A0E18]/90 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.92)]">
          {/* Crossfade Stage with Swipe & Arrow Navigation */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative aspect-[16/10] w-full overflow-hidden bg-[#07090F] sm:aspect-[16/9] lg:aspect-[21/10]"
          >
            {/* Dynamic Overhead Light Bar Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 z-10 h-1 rounded-full blur-sm transition-colors duration-500"
              style={{ backgroundColor: `${selectedColor.glowHex}99` }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 opacity-45 transition-all duration-700"
              style={{
                background: `radial-gradient(circle at 50% 48%, ${selectedColor.glowHex}44 0%, rgba(7, 9, 15, 0) 68%)`,
              }}
            />

            {/* Stacked Crossfading Color Renders */}
            {EWIND_COLORS.map((color) => {
              const isActive = color.id === selectedColor.id;
              return (
                <img
                  key={color.id}
                  src={color.imageSrc}
                  alt={`JMEV EWIND en color ${color.name}`}
                  loading={color.id === 'azul-alice' ? 'eager' : 'lazy'}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    isActive ? 'z-[2] opacity-100' : 'pointer-events-none z-[1] opacity-0'
                  }`}
                />
              );
            })}

            {/* Subtle Edge Vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#0A0E18] via-[#0A0E18]/45 to-transparent"
            />

            {/* Top-Left Index Pill */}
            <div className="absolute left-3 top-3 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#07090F]/80 px-3 py-1.5 backdrop-blur-md sm:left-5 sm:top-5">
              <Sparkles className="h-3.5 w-3.5 text-plasma-bright" />
              <span className="font-mono text-[11px] font-medium text-ink">
                0{activeIndex + 1} / 0{EWIND_COLORS.length} · {selectedColor.name}
              </span>
            </div>

            {/* Prev / Next Touch-Friendly Arrows */}
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Color anterior"
              className="absolute left-3 top-1/2 z-20 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#07090F]/80 text-ink backdrop-blur-md transition-all duration-200 hover:border-plasma/60 hover:bg-[#151C2C] sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Siguiente color"
              className="absolute right-3 top-1/2 z-20 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#07090F]/80 text-ink backdrop-blur-md transition-all duration-200 hover:border-plasma/60 hover:bg-[#151C2C] sm:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Bottom Mobile Swipe Hint */}
            <div className="absolute bottom-2.5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#07090F]/80 px-3 py-1 backdrop-blur-md sm:bottom-4">
              <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Deslizá o tocá abajo
              </span>
            </div>
          </div>

          {/* Interactive Swatches + Highlights + WhatsApp CTA */}
          <div className="border-t border-white/10 p-4 sm:p-6">
            {/* 5 Official Touch-Friendly Swatch Pills */}
            <div
              role="radiogroup"
              aria-label="Colores oficiales del JMEV EWIND"
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
            >
              {EWIND_COLORS.map((color, idx) => {
                const isSelected = color.id === selectedColor.id;
                const isLightSwatch = color.id === 'blanco';
                const spanClass =
                  idx === EWIND_COLORS.length - 1 ? 'col-span-2 sm:col-span-1' : '';
                return (
                  <button
                    key={color.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectColor(color)}
                    className={`flex min-h-[52px] items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-all duration-200 ${spanClass} ${
                      isSelected
                        ? 'bg-[#151C2C] text-ink'
                        : 'border border-white/10 bg-[#0D121E]/85 text-ink-muted hover:border-white/25 hover:text-ink'
                    }`}
                    style={
                      isSelected
                        ? {
                            border: `1px solid ${color.glowHex}`,
                            boxShadow: `0 0 24px -8px ${color.glowHex}aa`,
                          }
                        : undefined
                    }
                  >
                    <span
                      className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/35 shadow-inner"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, #ffffff55 0%, ${color.swatchHex} 58%, #00000044 100%)`,
                      }}
                    >
                      {isSelected && (
                        <Check
                          className={`h-3.5 w-3.5 ${
                            isLightSwatch ? 'text-obsidian' : 'text-white'
                          }`}
                        />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {color.name}
                      </p>
                      <p className="font-mono text-[10px] text-ink-muted">
                        {isSelected ? 'Activo' : 'Oficial'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Exterior Hardware Highlights + Direct WhatsApp CTA */}
            <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-center">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-8">
                {EXTERIOR_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#07090F]/75 p-3"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-alice/25 bg-alice/10 text-alice-soft">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-ink sm:text-[13px]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl border border-emerald-400/45 bg-gradient-to-r from-emerald-500/25 via-teal-500/20 to-plasma/25 px-4 py-3 text-center text-sm font-semibold text-ink shadow-[0_0_26px_-8px_rgba(52,211,153,0.65)] transition-all duration-200 hover:border-emerald-300/75 hover:brightness-110"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 text-emerald-300" />
                  <span className="leading-tight">
                    Consultar {versionMeta.name} en {selectedColor.name}
                    <span className="block font-mono text-[11px] font-normal text-emerald-200">
                      {versionMeta.priceFormatted} · {EWIND_COMMERCIAL.advisorName} ·{' '}
                      <span className="whitespace-nowrap">
                        {EWIND_COMMERCIAL.whatsappDisplay}
                      </span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
