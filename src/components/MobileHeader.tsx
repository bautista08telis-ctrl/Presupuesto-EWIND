import React from 'react';
import {
  Armchair,
  ClipboardList,
  Compass,
  FileDown,
  MessageCircle,
  Radar,
  Zap,
} from 'lucide-react';
import { EWIND_COMMERCIAL, type EwindVersionId } from '../config/ewindSpecs';
import { JmevEmblem } from './BrandMarks';

export interface MobileHeaderProps {
  activeSection: string;
  selectedVersion: EwindVersionId;
  onNavigate: (id: string) => void;
  onPrint: () => void;
  whatsappHref: string;
}

const DESKTOP_NAV_ITEMS: Array<{ id: string; label: string }> = [
  { id: 'hero', label: 'Inicio' },
  { id: 'autonomia', label: 'Autonomía' },
  { id: 'colores', label: 'Colores' },
  { id: 'confort', label: 'Confort' },
  { id: 'rayos-x', label: 'Rayos-X' },
  { id: 'ficha', label: 'Ficha' },
];

const MOBILE_DOCK_ITEMS: Array<{
  id: string;
  label: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'hero', label: 'Inicio', icon: Compass },
  { id: 'autonomia', label: '610 km', icon: Zap },
  { id: 'confort', label: 'Confort', icon: Armchair },
  { id: 'rayos-x', label: 'Rayos-X', icon: Radar },
  { id: 'ficha', label: 'Ficha', icon: ClipboardList },
];

export const MobileHeader: React.FC<MobileHeaderProps> = ({
  activeSection,
  selectedVersion,
  onNavigate,
  onPrint,
  whatsappHref,
}) => {
  const activeVersionMeta = EWIND_COMMERCIAL.versions[selectedVersion];

  return (
    <>
      {/* Top Frosted Obsidian Bar */}
      <header
        data-no-print="true"
        className="fixed inset-x-0 top-0 z-40 h-14 border-b border-white/10 bg-[#07090F]/85 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          {/* Brand Mark + EWIND Neon Badge */}
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="group flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl pr-0.5 text-left transition-opacity duration-200 hover:opacity-95 sm:gap-2 sm:pr-1.5"
            aria-label="Ir al inicio de JMEV EWIND"
          >
            <JmevEmblem className="h-4 w-auto text-ink sm:h-6" />
            <span className="inline-flex items-center gap-1 rounded-full border border-plasma/40 bg-plasma/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-plasma-bright shadow-[0_0_16px_-4px_rgba(56,189,248,0.65)] sm:gap-1.5 sm:px-2.5 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-plasma shadow-[0_0_8px_#38BDF8]" />
              EWIND
            </span>
          </button>

          {/* Desktop Navigation Pills */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0E131F]/80 p-1 lg:flex"
          >
            {DESKTOP_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`min-h-[36px] rounded-full px-3.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-alice/25 to-plasma/25 text-ink shadow-[inset_0_0_0_1px_rgba(56,189,248,0.45),0_0_18px_-6px_rgba(56,189,248,0.65)]'
                      : 'text-ink-muted hover:bg-white/5 hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Version Indicator (xl), PDF & WhatsApp CTA */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => onNavigate('ficha')}
              className="hidden items-center gap-1.5 rounded-full border border-alice/25 bg-alice/10 px-3 py-1.5 text-xs font-medium text-alice-soft transition-colors duration-200 hover:border-plasma/50 hover:text-ink xl:inline-flex"
              title="Ver comparador de versiones"
            >
              <span>{activeVersionMeta.name}</span>
              <span className="font-mono text-[11px] text-ink">
                {activeVersionMeta.priceFormatted}
              </span>
            </button>

            <button
              type="button"
              onClick={onPrint}
              aria-label="Imprimir o guardar ficha técnica en PDF"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2.5 text-xs font-semibold text-ink transition-all duration-200 hover:border-alice/45 hover:bg-alice/10 sm:min-h-[40px] sm:px-3"
            >
              <FileDown className="h-4 w-4 text-alice" />
              <span className="hidden sm:inline">PDF</span>
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Consultar por WhatsApp con ${EWIND_COMMERCIAL.advisorName} ${EWIND_COMMERCIAL.whatsappDisplay}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-plasma/25 px-2.5 py-1.5 text-xs font-semibold text-ink shadow-[0_0_20px_-6px_rgba(52,211,153,0.6)] transition-all duration-200 hover:border-emerald-300/70 hover:brightness-110 sm:px-3.5"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-emerald-300" />
              <span className="whitespace-nowrap text-[11px] leading-none sm:text-xs">
                {EWIND_COMMERCIAL.advisorName} · {EWIND_COMMERCIAL.whatsappDisplay}
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile-Only Floating Bottom Thumb Navigation Dock */}
      <nav
        aria-label="Navegación rápida móvil"
        data-no-print="true"
        className="fixed inset-x-3 bottom-3 z-50 rounded-2xl border border-white/15 bg-[#0B0F1A]/92 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl lg:hidden"
      >
        <div className="grid grid-cols-6 items-center gap-1">
          {MOBILE_DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeSection === item.id ||
              (item.id === 'hero' && activeSection === 'colores');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-center transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-b from-plasma/25 to-alice/15 text-ink shadow-[inset_0_0_0_1px_rgba(56,189,248,0.45)]'
                    : 'text-ink-muted hover:bg-white/5 hover:text-ink'
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] ${
                    isActive ? 'text-plasma-bright' : 'text-ink-muted'
                  }`}
                />
                <span className="text-[10px] font-medium leading-tight tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* Quick WhatsApp Pill inside Mobile Dock */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${EWIND_COMMERCIAL.advisorName} ${EWIND_COMMERCIAL.whatsappDisplay}`}
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl border border-emerald-400/45 bg-gradient-to-b from-emerald-500/30 to-cyan-500/20 px-1 py-1 text-center text-emerald-100 shadow-[0_0_18px_-5px_rgba(52,211,153,0.75)] transition-all duration-200 active:scale-95"
          >
            <MessageCircle className="h-[18px] w-[18px] text-emerald-300" />
            <span className="text-[10px] font-semibold leading-tight tracking-tight">
              WhatsApp
            </span>
          </a>
        </div>
      </nav>
    </>
  );
};
