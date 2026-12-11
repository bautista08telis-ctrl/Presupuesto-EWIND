import React from 'react';
import {
  ArrowUp,
  BatteryCharging,
  CheckCircle2,
  Crown,
  Info,
  MessageCircle,
  Printer,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { JmevEmblem } from './BrandMarks';
import {
  EWIND_COMMERCIAL,
  type EwindColorOption,
  type EwindVersionId,
} from '../config/ewindSpecs';

export interface ClosingFooterProps {
  selectedVersion: EwindVersionId;
  onSelectVersion: (version: EwindVersionId) => void;
  selectedColor: EwindColorOption;
  whatsappHref: string;
  onPrint: () => void;
  onNavigate: (id: string) => void;
}

export const ClosingFooter: React.FC<ClosingFooterProps> = ({
  selectedVersion,
  onSelectVersion,
  selectedColor,
  whatsappHref,
  onPrint,
  onNavigate,
}) => {
  const versionInfo = EWIND_COMMERCIAL.versions[selectedVersion];
  const isLuxury = selectedVersion === 'luxury';

  return (
    <footer
      id="contacto"
      data-reveal
      className="relative overflow-hidden border-t border-white/10 bg-[#05070D] pt-14 pb-28 sm:pt-20 lg:pb-12"
    >
      {/* Subtle Ambient Bottom Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-64 max-w-4xl rounded-full blur-[120px]"
        style={{ background: `${selectedColor.glowHex}22` }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Neo-Luxury Closing Card */}
        <div className="overflow-hidden rounded-3xl border border-[#89B6E8]/25 bg-gradient-to-br from-[#121A2B]/95 via-[#0B0F1A]/95 to-[#07090F] p-5 shadow-obsidian-card backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left: Selected Configuration Recap */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <JmevEmblem className="h-7 w-auto text-[#F4F6FA]" />
                <span className="rounded-full border border-[#89B6E8]/30 bg-[#89B6E8]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#89B6E8]">
                  {EWIND_COMMERCIAL.modelName}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F4F6FA] sm:text-3xl lg:text-4xl">
                ¿Listo para conocer el{' '}
                <span className="text-gradient-alice">EWIND</span> en persona?
              </h2>

              <p className="mt-2.5 text-[15px] leading-relaxed text-[#C5D0E2] sm:text-base">
                Tu selección actual ya queda precargada para enviársela directo
                a <strong className="text-[#F4F6FA]">{EWIND_COMMERCIAL.advisorName}</strong>{' '}
                por WhatsApp y coordinar disponibilidad, financiación o test
                drive.
              </p>

              {/* Selected Summary Box */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#07090F]/85 p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#0E131F]">
                      <img
                        src={selectedColor.imageSrc}
                        alt={`JMEV EWIND en color ${selectedColor.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/12 px-2.5 py-0.5 text-xs font-semibold text-[#7DD3FC]">
                          {isLuxury && <Crown className="h-3 w-3" />}
                          Versión {versionInfo.name}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5D0E2]">
                          <span
                            className="h-3 w-3 rounded-full border border-white/40"
                            style={{ backgroundColor: selectedColor.swatchHex }}
                          />
                          {selectedColor.name}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-2xl font-bold text-[#F4F6FA]">
                        {versionInfo.priceFormatted}
                      </div>
                      <p className="mt-0.5 text-xs text-[#9AA8C1]">
                        {versionInfo.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Quick Switcher Comfort / Luxury */}
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectVersion('comfort')}
                      className={`min-h-[44px] flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition sm:flex-none ${
                        !isLuxury
                          ? 'border-[#89B6E8] bg-[#89B6E8]/20 text-[#F4F6FA]'
                          : 'border-white/10 bg-[#0E131F] text-[#9AA8C1] hover:text-[#F4F6FA]'
                      }`}
                    >
                      Comfort
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectVersion('luxury')}
                      className={`min-h-[44px] flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition sm:flex-none ${
                        isLuxury
                          ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-[#F4F6FA]'
                          : 'border-white/10 bg-[#0E131F] text-[#9AA8C1] hover:text-[#F4F6FA]'
                      }`}
                    >
                      Luxury
                    </button>
                  </div>
                </div>

                {/* Fast Specs Badges */}
                <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3.5 text-xs text-[#C5D0E2]">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-2.5 py-1">
                    <BatteryCharging className="h-3.5 w-3.5 text-[#38BDF8]" />
                    610 km CLTC · 70,39 kWh LFP
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-2.5 py-1">
                    <Zap className="h-3.5 w-3.5 text-[#89B6E8]" />
                    165 kW · 25 min (30–80%) · V2L 6,6 kW
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-2.5 py-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    {isLuxury ? 'ADAS completo + 360° + 6 Airbags' : 'ESC · 4 Airbags · 4 Radares'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Direct Advisor CTA Stack */}
            <div className="flex flex-col gap-3.5 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#07090F]/80 p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#89B6E8]">
                      Asesor Comercial Directo
                    </div>
                    <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 font-display text-lg font-bold text-[#F4F6FA] sm:text-xl">
                      <span>{EWIND_COMMERCIAL.advisorName}</span>
                      <span aria-hidden="true" className="text-[#8B9BB6]">·</span>
                      <span className="whitespace-nowrap font-mono text-[#7DD3FC]">
                        {EWIND_COMMERCIAL.whatsappDisplay}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-400/15 text-emerald-300">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                </div>

                {/* Primary WhatsApp CTA */}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] px-3 py-3.5 text-[13.5px] font-bold text-[#041309] shadow-[0_14px_34px_-10px_rgba(34,197,94,0.65)] transition hover:brightness-110 active:scale-[0.99] sm:gap-2.5 sm:px-5 sm:text-base"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 stroke-[2.2]" />
                  <span className="whitespace-nowrap">
                    WhatsApp {EWIND_COMMERCIAL.advisorName} ·{' '}
                    {EWIND_COMMERCIAL.whatsappDisplay}
                  </span>
                </a>

                {/* Secondary Print / Save PDF Button */}
                <button
                  type="button"
                  onClick={onPrint}
                  className="no-print mt-3 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-[#89B6E8]/35 bg-[#151C2C] px-5 py-3 text-sm font-semibold text-[#F4F6FA] transition hover:border-[#38BDF8] hover:bg-[#1B2438]"
                >
                  <Printer className="h-4 w-4 text-[#38BDF8]" />
                  <span>Imprimir / Guardar PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Legal, Price & Homologation Disclaimers */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B0F1A]/70 p-4 sm:p-5">
          <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#9AA8C1] sm:text-[13px]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#89B6E8]" />
            <div className="space-y-1.5">
              <p className="font-medium text-[#C5D0E2]">
                {EWIND_COMMERCIAL.priceNote} {EWIND_COMMERCIAL.legalDisclaimer}
              </p>
              <p>{EWIND_COMMERCIAL.autonomyDisclaimer}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#8B9BB6]">
          <div className="flex items-center gap-3">
            <JmevEmblem compact className="h-5 w-auto text-[#89B6E8]" />
            <span>
              {EWIND_COMMERCIAL.modelName} · {EWIND_COMMERCIAL.subtitle} · Ficha
              Técnica Interactiva
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="no-print inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/10 bg-[#0E131F] px-3.5 py-2 text-xs font-semibold text-[#C5D0E2] transition hover:border-[#89B6E8]/40 hover:text-[#F4F6FA]"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Volver arriba</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
