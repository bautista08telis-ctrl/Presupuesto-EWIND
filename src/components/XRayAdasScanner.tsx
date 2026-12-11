import React, { useCallback, useRef, useState } from 'react';
import {
  BatteryCharging,
  Camera,
  CheckCircle2,
  Cpu,
  Crown,
  Eye,
  Layers,
  Radar,
  ScanLine,
  Shield,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  EWIND_COMMERCIAL,
  XRAY_HOTSPOTS,
  type EwindVersionId,
  type XRayHotspot,
} from '../config/ewindSpecs';

export interface XRayAdasScannerProps {
  selectedVersion: EwindVersionId;
  onSelectVersion: (version: EwindVersionId) => void;
}

const QUICK_SCAN_PRESETS = [
  { label: 'Exterior', value: 0 },
  { label: '50%', value: 50 },
  { label: 'Rayos-X', value: 100 },
];

const COMFORT_SAFETY_ITEMS = [
  '4 radares de estacionamiento traseros',
  'Cámara de reversa de alta definición',
  'Control de crucero convencional',
  '4 airbags (frontales + laterales)',
  'ESC · ABS · EBD · EBA · TCS/ASR',
  'Asistentes HSA (pendiente) y HDC/HDA (descenso)',
  'Alerta acústica peatones (VSP) + presión neumáticos',
  'Desbloqueo y corte automático de energía por colisión',
];

const LUXURY_ADAS_ITEMS = [
  '6 radares delanteros + 6 radares traseros',
  '2 radares traseros de ángulo muerto (BSD)',
  'Cámara de visión panorámica de 360°',
  'Frenado autónomo de emergencia (AEB) + FCW',
  'Control de crucero adaptativo velocidad completa (FSRA)',
  'LKA · LDW · LDP · Mantenimiento emergencia (ELK)',
  'Asistencia en atascos y autopista (TJA/HWA) + LCA',
  'Tráfico cruzado FCTA / RCTA + alerta puertas DOW/DOA',
  'Control inteligente de luces largas (IHC)',
  '6 airbags integrales (suma airbags de cortina)',
];

function getHotspotIcon(category: XRayHotspot['category']) {
  switch (category) {
    case 'bateria':
      return BatteryCharging;
    case 'motor':
      return Zap;
    case 'adas':
      return Radar;
    case 'confort':
      return Shield;
  }
}

export const XRayAdasScanner: React.FC<XRayAdasScannerProps> = ({
  selectedVersion,
  onSelectVersion,
}) => {
  const [scanPercent, setScanPercent] = useState<number>(58);
  const [activeHotspotId, setActiveHotspotId] = useState<string>(
    XRAY_HOTSPOTS[0].id,
  );
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeHotspot =
    XRAY_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? XRAY_HOTSPOTS[0];
  const ActiveHotspotIcon = getHotspotIcon(activeHotspot.category);

  const isLuxury = selectedVersion === 'luxury';

  const updateScanFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, Math.round(raw)));
    setScanPercent(clamped);
  }, []);

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if ((event.target as HTMLElement).closest('button')) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
      updateScanFromClientX(event.clientX);
    },
    [updateScanFromClientX],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      updateScanFromClientX(event.clientX);
    },
    [isDragging, updateScanFromClientX],
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <section
      id="rayos-x"
      data-reveal
      className="relative overflow-hidden py-16 sm:py-24"
    >
      {/* Background atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-full max-w-[760px] -translate-x-1/2 rounded-full bg-[#38BDF8]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0E131F]/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#7DD3FC]">
            <ScanLine className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Ingeniería Interna &amp; Escudo Activo</span>
          </div>

          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F6FA] sm:text-4xl lg:text-5xl">
            Escáner Rayos-X &amp;{' '}
            <span className="font-serif font-normal italic text-[#89B6E8]">
              Escudo ADAS 360°
            </span>
          </h2>

          <p className="mt-3 text-[15px] leading-relaxed text-[#C5D0E2] sm:text-base">
            Deslizá el escáner para revelar la batería LFP de 70,39 kWh bajo el
            piso, el motor PMSM de 165 kW y la arquitectura de seguridad activa
            de Comfort frente a la suite integral de Luxury.
          </p>
        </div>

        {/* =============================================================== */}
        {/* PART 1: PIXEL-ALIGNED X-RAY REVEAL SCANNER                      */}
        {/* =============================================================== */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-[#89B6E8]/25 bg-[#0B0F1A]/90 p-3 shadow-obsidian-card backdrop-blur-xl sm:mt-10 sm:p-5">
          {/* Interactive Stage */}
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl border border-white/10 bg-[#07090F] touch-pan-y"
            aria-label="Escáner interactivo Exterior a Rayos-X del JMEV EWIND"
          >
            {/* Base Layer: Exterior Studio Render */}
            <img
              src="./xray/ewind-exterior-base.webp"
              alt="JMEV EWIND vista exterior estudio oscuro"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />

            {/* Top Layer: Pixel-Aligned X-Ray Cutaway */}
            <img
              src="./xray/ewind-xray.webp"
              alt="JMEV EWIND vista interna Rayos-X batería LFP 70,39 kWh y motor PMSM 165 kW"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              style={{
                clipPath: `inset(0 ${100 - scanPercent}% 0 0)`,
              }}
            />

            {/* Subtle Blueprint Vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F]/70 via-transparent to-[#07090F]/35"
            />

            {/* Top Stage Labels */}
            <div className="pointer-events-none absolute left-3 right-3 top-3 flex items-center justify-between gap-2 sm:left-4 sm:right-4 sm:top-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#07090F]/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7DD3FC] backdrop-blur-md">
                <Cpu className="h-3.5 w-3.5 text-[#38BDF8]" />
                Rayos-X · {scanPercent}%
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#07090F]/80 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#C5D0E2] backdrop-blur-md">
                <Eye className="h-3.5 w-3.5 text-[#89B6E8]" />
                Exterior
              </span>
            </div>

            {/* Glowing Alice-Blue / Plasma-Cyan Laser Scanline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 top-0 z-10 w-[2px] -translate-x-1/2"
              style={{
                left: `${scanPercent}%`,
                background:
                  'linear-gradient(180deg, rgba(137,182,232,0.3) 0%, #38BDF8 35%, #F4F6FA 50%, #89B6E8 68%, rgba(56,189,248,0.25) 100%)',
                boxShadow:
                  '0 0 18px 2px rgba(56, 189, 248, 0.85), 0 0 42px 6px rgba(137, 182, 232, 0.45)',
              }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#7DD3FC]/80 bg-[#07090F]/90 text-[#38BDF8] shadow-[0_0_24px_rgba(56,189,248,0.75)]">
                <ScanLine className="h-5 w-5" />
              </div>
            </div>

            {/* Interactive Glowing Hotspot Pins */}
            {XRAY_HOTSPOTS.map((hotspot) => {
              const isActive = hotspot.id === activeHotspot.id;
              return (
                <button
                  key={hotspot.id}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveHotspotId(hotspot.id);
                    if (scanPercent < hotspot.xPercent + 10) {
                      setScanPercent(Math.min(100, Math.max(65, hotspot.xPercent + 16)));
                    }
                  }}
                  style={{
                    left: `${hotspot.xPercent}%`,
                    top: `${hotspot.yPercent}%`,
                  }}
                  aria-label={`${hotspot.title}: ${hotspot.metric}`}
                  aria-pressed={isActive}
                  className="group absolute z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-none"
                >
                  <span
                    className={`absolute h-7 w-7 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'scale-125 animate-ping bg-[#38BDF8]/40'
                        : 'bg-[#89B6E8]/20 group-hover:scale-110'
                    }`}
                  />
                  <span
                    className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                      isActive
                        ? 'scale-110 border-[#F4F6FA] bg-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.95)]'
                        : hotspot.luxuryOnly
                          ? 'border-[#7DD3FC] bg-[#0B0F1A]/90 shadow-[0_0_12px_rgba(56,189,248,0.55)]'
                          : 'border-[#89B6E8] bg-[#0B0F1A]/90 shadow-[0_0_12px_rgba(137,182,232,0.5)]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-[#07090F]' : 'bg-[#F4F6FA]'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Slider + Quick Tap Presets */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            <div className="flex flex-1 items-center gap-3">
              <label
                htmlFor="ewind-xray-slider"
                className="shrink-0 font-mono text-xs font-medium uppercase tracking-wider text-[#9AA8C1]"
              >
                Escáner
              </label>
              <input
                id="ewind-xray-slider"
                type="range"
                min={0}
                max={100}
                value={scanPercent}
                onChange={(e) => setScanPercent(Number(e.target.value))}
                aria-label="Porcentaje de vista Rayos-X"
                className="w-full"
              />
              <span className="w-11 shrink-0 text-right font-mono text-xs font-semibold text-[#38BDF8]">
                {scanPercent}%
              </span>
            </div>

            <div className="flex items-center gap-2">
              {QUICK_SCAN_PRESETS.map((preset) => {
                const isSelected = scanPercent === preset.value;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setScanPercent(preset.value)}
                    className={`min-h-[44px] flex-1 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:flex-none ${
                      isSelected
                        ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-[#F4F6FA] shadow-[0_0_18px_-6px_rgba(56,189,248,0.7)]'
                        : 'border-white/10 bg-[#07090F]/80 text-[#C5D0E2] hover:border-[#89B6E8]/40'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hotspot Telemetry Panel + Quick Hotspot Selector Pills */}
          <div className="mt-4 rounded-2xl border border-white/10 bg-[#07090F]/85 p-4 sm:p-5">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-3">
              {XRAY_HOTSPOTS.map((hotspot) => {
                const isSelected = hotspot.id === activeHotspot.id;
                return (
                  <button
                    key={hotspot.id}
                    type="button"
                    onClick={() => {
                      setActiveHotspotId(hotspot.id);
                      if (scanPercent < 40) setScanPercent(75);
                    }}
                    className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border px-3 py-2 font-mono text-xs font-medium transition ${
                      isSelected
                        ? 'border-[#38BDF8] bg-[#151C2C] text-[#F4F6FA]'
                        : 'border-white/10 bg-[#0E131F]/80 text-[#9AA8C1] hover:border-white/25 hover:text-[#F4F6FA]'
                    }`}
                  >
                    <span>{hotspot.code}</span>
                    {hotspot.luxuryOnly && (
                      <Crown className="h-3 w-3 text-[#38BDF8]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#38BDF8]">
                  <ActiveHotspotIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-[#F4F6FA]">
                      {activeHotspot.title}
                    </h3>
                    {activeHotspot.luxuryOnly && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#7DD3FC]">
                        <Crown className="h-3 w-3" />
                        Exclusivo Luxury
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#89B6E8]">
                    {activeHotspot.metric}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#C5D0E2]">
                    {activeHotspot.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =============================================================== */}
        {/* PART 2: INTERACTIVE ESCUDO ADAS 360° RADAR VISUALIZER           */}
        {/* =============================================================== */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#38BDF8]/25 bg-[#0B0F1A]/90 p-5 shadow-obsidian-card backdrop-blur-xl sm:mt-14 sm:p-7">
          {/* Header + Version Switcher */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
                <Radar className="h-4 w-4" />
                <span>Escudo ADAS 360° Interactivo</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F6FA] sm:text-3xl">
                Compará el perímetro de sensores en tiempo real
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#C5D0E2]">
                Cambiá entre Comfort y Luxury para visualizar la cobertura de
                radares, cámara panorámica 360°, asistencias ADAS y bolsas de
                aire.
              </p>
            </div>

            {/* Version Toggle Pills */}
            <div
              className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-[#07090F] p-1.5 lg:w-[340px]"
              role="tablist"
              aria-label="Seleccionar versión para el radar ADAS"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isLuxury}
                onClick={() => onSelectVersion('comfort')}
                className={`min-h-[48px] rounded-xl px-3 py-2 text-left transition ${
                  !isLuxury
                    ? 'border border-[#89B6E8]/45 bg-[#151C2C] text-[#F4F6FA] shadow-glow-alice'
                    : 'border border-transparent text-[#9AA8C1] hover:text-[#F4F6FA]'
                }`}
              >
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#89B6E8]">
                  Comfort
                </span>
                <span className="block font-mono text-sm font-bold text-[#F4F6FA]">
                  {EWIND_COMMERCIAL.versions.comfort.priceFormatted}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={isLuxury}
                onClick={() => onSelectVersion('luxury')}
                className={`min-h-[48px] rounded-xl px-3 py-2 text-left transition ${
                  isLuxury
                    ? 'border border-[#38BDF8]/55 bg-[#151C2C] text-[#F4F6FA] shadow-glow-plasma'
                    : 'border border-transparent text-[#9AA8C1] hover:text-[#F4F6FA]'
                }`}
              >
                <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                  <Crown className="h-3 w-3" />
                  Luxury
                </span>
                <span className="block font-mono text-sm font-bold text-[#F4F6FA]">
                  {EWIND_COMMERCIAL.versions.luxury.priceFormatted}
                </span>
              </button>
            </div>
          </div>

          {/* Radar Blueprint SVG + Details Grid */}
          <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Top-Down SVG Radar Visualizer */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#07090F] p-4 lg:col-span-6">
              {/* Live Status Corner Tag */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F4F6FA]">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isLuxury ? 'bg-[#38BDF8]' : 'bg-[#89B6E8]'
                    }`}
                  />
                  {isLuxury
                    ? '14 Radares · Cámara 360° · 6 Airbags'
                    : '4 Radares Traseros · Cámara Reversa · 4 Airbags'}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-[#9AA8C1]">
                  {isLuxury ? 'ADAS Nivel 2' : 'Seguridad Activa Base'}
                </span>
              </div>

              <svg
                viewBox="0 0 420 460"
                className="mx-auto w-full max-w-[360px]"
                role="img"
                aria-label={
                  isLuxury
                    ? 'Diagrama superior de radares 360 grados y asistencias ADAS de la versión Luxury'
                    : 'Diagrama superior de sensores traseros y seguridad de la versión Comfort'
                }
              >
                <defs>
                  <radialGradient id="ewind360Halo" cx="50%" cy="50%" r="50%">
                    <stop offset="55%" stopColor="#38BDF8" stopOpacity="0" />
                    <stop offset="85%" stopColor="#38BDF8" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="frontBeam" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.46" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.02" />
                  </linearGradient>
                  <linearGradient id="rearBeam" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#89B6E8" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#89B6E8" stopOpacity="0.03" />
                  </linearGradient>
                  <linearGradient id="bsdBeam" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.04" />
                  </linearGradient>
                  <linearGradient id="suvBody" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E2B45" />
                    <stop offset="50%" stopColor="#121A2C" />
                    <stop offset="100%" stopColor="#1A253B" />
                  </linearGradient>
                </defs>

                {/* Blueprint Subtle Grid */}
                <g stroke="rgba(137, 182, 232, 0.08)" strokeWidth="1">
                  <line x1="60" y1="20" x2="60" y2="440" />
                  <line x1="135" y1="20" x2="135" y2="440" />
                  <line x1="210" y1="20" x2="210" y2="440" strokeDasharray="4 6" />
                  <line x1="285" y1="20" x2="285" y2="440" />
                  <line x1="360" y1="20" x2="360" y2="440" />
                  <line x1="20" y1="90" x2="400" y2="90" />
                  <line x1="20" y1="230" x2="400" y2="230" strokeDasharray="4 6" />
                  <line x1="20" y1="370" x2="400" y2="370" />
                </g>

                {/* LUXURY ONLY: 360° Camera Panoramic Halo + Lane Assist Rails */}
                {isLuxury && (
                  <g>
                    <circle
                      cx="210"
                      cy="230"
                      r="164"
                      fill="url(#ewind360Halo)"
                      stroke="rgba(56, 189, 248, 0.32)"
                      strokeWidth="1.2"
                      strokeDasharray="6 6"
                      className="animate-pulse"
                    />
                    {/* LKA / LDW / ELK Lane Guidelines */}
                    <line
                      x1="108"
                      y1="26"
                      x2="108"
                      y2="434"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      strokeDasharray="10 8"
                      opacity="0.55"
                    />
                    <line
                      x1="312"
                      y1="26"
                      x2="312"
                      y2="434"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      strokeDasharray="10 8"
                      opacity="0.55"
                    />

                    {/* Forward Long-Range AEB / FCW / FSRA / IHC Cone */}
                    <path
                      d="M210 112 L134 18 Q210 4 286 18 Z"
                      fill="url(#frontBeam)"
                      className="animate-pulse"
                    />
                    {/* Front Cross Traffic Alert (FCTA) Arcs */}
                    <path
                      d="M158 118 L72 78 Q92 48 134 52 Z"
                      fill="rgba(56, 189, 248, 0.16)"
                    />
                    <path
                      d="M262 118 L348 78 Q328 48 286 52 Z"
                      fill="rgba(56, 189, 248, 0.16)"
                    />

                    {/* 6 Front Ultrasonic Radar Arcs */}
                    <path
                      d="M156 106 Q210 82 264 106"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      opacity="0.85"
                    />
                    <path
                      d="M148 92 Q210 62 272 92"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="1.5"
                      opacity="0.5"
                    />

                    {/* 2 Lateral Rear BSD / LCA / DOW-DOA Cones */}
                    <path
                      d="M148 282 L44 334 Q38 268 72 232 Z"
                      fill="url(#bsdBeam)"
                      className="animate-pulse"
                    />
                    <path
                      d="M272 282 L376 334 Q382 268 348 232 Z"
                      fill="url(#bsdBeam)"
                      className="animate-pulse"
                    />

                    {/* RCTA Rear Cross Traffic Sweeps */}
                    <path
                      d="M158 342 L74 396 Q98 424 142 414 Z"
                      fill="rgba(56, 189, 248, 0.18)"
                    />
                    <path
                      d="M262 342 L346 396 Q322 424 278 414 Z"
                      fill="rgba(56, 189, 248, 0.18)"
                    />
                  </g>
                )}

                {/* COMFORT + LUXURY: Rear Camera & Rear Radar Cones */}
                <path
                  d="M210 348 L142 436 Q210 448 278 436 Z"
                  fill="url(#rearBeam)"
                  className="animate-pulse"
                />
                <path
                  d="M158 354 Q210 378 262 354"
                  fill="none"
                  stroke={isLuxury ? '#38BDF8' : '#89B6E8'}
                  strokeWidth="2"
                  opacity="0.9"
                />
                <path
                  d="M148 368 Q210 398 272 368"
                  fill="none"
                  stroke={isLuxury ? '#38BDF8' : '#89B6E8'}
                  strokeWidth="1.5"
                  opacity="0.55"
                />

                {/* Top-Down JMEV EWIND SUV Silhouette */}
                <g>
                  {/* 4 Wheels */}
                  <rect x="140" y="142" width="12" height="36" rx="4" fill="#0B111E" stroke="#64748B" strokeWidth="1.2" />
                  <rect x="268" y="142" width="12" height="36" rx="4" fill="#0B111E" stroke="#64748B" strokeWidth="1.2" />
                  <rect x="140" y="282" width="12" height="36" rx="4" fill="#0B111E" stroke="#64748B" strokeWidth="1.2" />
                  <rect x="268" y="282" width="12" height="36" rx="4" fill="#0B111E" stroke="#64748B" strokeWidth="1.2" />

                  {/* Main Body Shell */}
                  <rect
                    x="148"
                    y="112"
                    width="124"
                    height="236"
                    rx="36"
                    fill="url(#suvBody)"
                    stroke={isLuxury ? '#38BDF8' : '#89B6E8'}
                    strokeWidth="2"
                  />

                  {/* Side Mirrors */}
                  <path d="M148 172 L134 179 L136 190 L148 186 Z" fill="#1E2B45" stroke="#89B6E8" strokeWidth="1" />
                  <path d="M272 172 L286 179 L284 190 L272 186 Z" fill="#1E2B45" stroke="#89B6E8" strokeWidth="1" />

                  {/* Continuous Front LED DRL Lightbar */}
                  <path
                    d="M164 120 Q210 114 256 120"
                    fill="none"
                    stroke="#F4F6FA"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* Windshield */}
                  <path
                    d="M164 164 Q210 154 256 164 L249 196 Q210 190 171 196 Z"
                    fill="#07090F"
                    stroke="rgba(137, 182, 232, 0.35)"
                    strokeWidth="1.2"
                  />

                  {/* Cabin Roof (Panoramic glass glow in Luxury) */}
                  <rect
                    x="167"
                    y="200"
                    width="86"
                    height="96"
                    rx="14"
                    fill={isLuxury ? 'rgba(56, 189, 248, 0.14)' : '#0B111E'}
                    stroke={isLuxury ? '#38BDF8' : 'rgba(137, 182, 232, 0.28)'}
                    strokeWidth="1.4"
                  />

                  {/* Rear Window */}
                  <path
                    d="M172 302 Q210 308 248 302 L254 328 Q210 335 166 328 Z"
                    fill="#07090F"
                    stroke="rgba(137, 182, 232, 0.3)"
                    strokeWidth="1.2"
                  />

                  {/* Rear LED Lightbar */}
                  <path
                    d="M166 341 Q210 346 254 341"
                    fill="none"
                    stroke="#F87171"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    opacity="0.9"
                  />

                  {/* Internal Airbag Indicators (4 in Comfort, 6 with Curtain in Luxury) */}
                  <circle cx="192" cy="186" r="5" fill="#89B6E8" opacity="0.9" />
                  <circle cx="228" cy="186" r="5" fill="#89B6E8" opacity="0.9" />
                  <rect x="160" y="216" width="5" height="22" rx="2.5" fill="#89B6E8" opacity="0.85" />
                  <rect x="255" y="216" width="5" height="22" rx="2.5" fill="#89B6E8" opacity="0.85" />
                  {isLuxury && (
                    <>
                      <rect x="158" y="204" width="4" height="88" rx="2" fill="#38BDF8" opacity="0.95" />
                      <rect x="258" y="204" width="4" height="88" rx="2" fill="#38BDF8" opacity="0.95" />
                    </>
                  )}
                </g>

                {/* Radar Dots on Bumpers */}
                {isLuxury &&
                  [164, 182, 200, 220, 238, 256].map((x) => (
                    <circle key={`front-${x}`} cx={x} cy="112" r="2.8" fill="#38BDF8" />
                  ))}
                {(isLuxury
                  ? [164, 182, 200, 220, 238, 256]
                  : [176, 198, 222, 244]
                ).map((x) => (
                  <circle
                    key={`rear-${x}`}
                    cx={x}
                    cy="348"
                    r="2.8"
                    fill={isLuxury ? '#38BDF8' : '#89B6E8'}
                  />
                ))}

                {/* Clean Technical Annotations */}
                <g fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
                  {isLuxury ? (
                    <>
                      <text x="210" y="34" textAnchor="middle" fill="#7DD3FC">
                        AEB · FCW · FSRA · IHC
                      </text>
                      <text x="64" y="256" textAnchor="middle" fill="#C4B5FD">
                        BSD / LCA
                      </text>
                      <text x="356" y="256" textAnchor="middle" fill="#C4B5FD">
                        DOW / DOA
                      </text>
                      <text x="210" y="424" textAnchor="middle" fill="#7DD3FC">
                        6+6 RADARES · 360° · RCTA
                      </text>
                    </>
                  ) : (
                    <>
                      <text x="210" y="48" textAnchor="middle" fill="#8B9BB6">
                        CONTROL CRUCERO · ESC · ABS
                      </text>
                      <text x="210" y="424" textAnchor="middle" fill="#89B6E8">
                        4 RADARES TRASEROS · CÁMARA REVERSA
                      </text>
                    </>
                  )}
                </g>
              </svg>
            </div>

            {/* Active Version ADAS & Safety Suite Breakdown */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              {/* Summary Metrics */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#07090F]/85 p-3.5 text-center">
                  <Radar className="mx-auto h-4 w-4 text-[#38BDF8]" />
                  <div className="mt-1.5 font-mono text-xl font-bold text-[#F4F6FA]">
                    {isLuxury ? '14' : '4'}
                  </div>
                  <div className="text-[11px] text-[#9AA8C1]">
                    {isLuxury ? 'Radares totales' : 'Radares traseros'}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#07090F]/85 p-3.5 text-center">
                  <Camera className="mx-auto h-4 w-4 text-[#38BDF8]" />
                  <div className="mt-1.5 font-mono text-xl font-bold text-[#F4F6FA]">
                    {isLuxury ? '360°' : 'HD'}
                  </div>
                  <div className="text-[11px] text-[#9AA8C1]">
                    {isLuxury ? 'Visión panorámica' : 'Cámara reversa'}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#07090F]/85 p-3.5 text-center">
                  <ShieldAlert className="mx-auto h-4 w-4 text-[#89B6E8]" />
                  <div className="mt-1.5 font-mono text-xl font-bold text-[#F4F6FA]">
                    {isLuxury ? '6' : '4'}
                  </div>
                  <div className="text-[11px] text-[#9AA8C1]">
                    {isLuxury ? 'Airbags + cortina' : 'Airbags de serie'}
                  </div>
                </div>
              </div>

              {/* Feature List */}
              <div className="rounded-2xl border border-white/10 bg-[#07090F]/80 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span className="font-display text-base font-bold text-[#F4F6FA]">
                    {isLuxury
                      ? 'Suite ADAS Completa · Luxury'
                      : 'Seguridad Activa & Pasiva · Comfort'}
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded-full border border-[#89B6E8]/30 bg-[#89B6E8]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#89B6E8]">
                    {isLuxury ? 'USD 30.990' : 'USD 27.990'}
                  </span>
                </div>

                <ul className="mt-3.5 space-y-2.5">
                  {(isLuxury ? LUXURY_ADAS_ITEMS : COMFORT_SAFETY_ITEMS).map(
                    (item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[15px] leading-snug text-[#D6E0F0]"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isLuxury ? 'text-[#38BDF8]' : 'text-[#89B6E8]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>

              {/* Contextual Comparison Nudge */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-4 py-3.5">
                <div className="flex items-center gap-2.5 text-sm text-[#E2EEF9]">
                  {isLuxury ? (
                    <>
                      <Sparkles className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                      <span>
                        Por <strong>USD 3.000</strong> sobre Comfort, Luxury
                        integra toda la suite ADAS, cámara 360° y 6 airbags.
                      </span>
                    </>
                  ) : (
                    <>
                      <Layers className="h-4 w-4 shrink-0 text-[#89B6E8]" />
                      <span>
                        ¿Querés ver los 14 radares, AEB, FSRA y cámara 360°?
                      </span>
                    </>
                  )}
                </div>
                {!isLuxury && (
                  <button
                    type="button"
                    onClick={() => onSelectVersion('luxury')}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#38BDF8]/50 bg-[#38BDF8]/20 px-3.5 py-2 text-xs font-semibold text-[#F4F6FA] transition hover:bg-[#38BDF8]/30"
                  >
                    <Crown className="h-3.5 w-3.5 text-[#7DD3FC]" />
                    <span>Activar Luxury</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
