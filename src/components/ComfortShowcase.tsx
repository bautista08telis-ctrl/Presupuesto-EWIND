import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Armchair,
  ChevronLeft,
  ChevronRight,
  Crown,
  Maximize2,
  Monitor,
  Package,
  Radio,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  COMFORT_CARDS,
  EWIND_COMMERCIAL,
  type ComfortCardItem,
} from '../config/ewindSpecs';

const CABIN_PILLARS = [
  {
    icon: Monitor,
    value: '14,6" + 9,2"',
    label: 'Pantalla central + LCD digital',
  },
  {
    icon: Package,
    value: '450 L',
    label: 'Maletero + respaldo abatible',
  },
  {
    icon: Armchair,
    value: '6 + 4 pos.',
    label: 'Cuero sintético eléctrico',
  },
  {
    icon: Radio,
    value: 'Qi · BT · 6/8',
    label: 'Carga inalámbrica y audio',
  },
];

const BENTO_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-6',
  'lg:col-span-6',
];

export const ComfortShowcase: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const activeCard: ComfortCardItem | null =
    lightboxIndex !== null ? COMFORT_CARDS[lightboxIndex] : null;

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setIsZoomed(false);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setIsZoomed(false);
  }, []);

  const stepLightbox = useCallback((delta: number) => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + COMFORT_CARDS.length) % COMFORT_CARDS.length;
    });
    setIsZoomed(false);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        stepLightbox(1);
      } else if (event.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (event.key === '+' || event.key === '=') {
        setIsZoomed(true);
      } else if (event.key === '-') {
        setIsZoomed(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  const scrollToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(COMFORT_CARDS.length - 1, index));
    setActiveSlide(clamped);
    const target = cardRefs.current[clamped];
    if (target && carouselRef.current) {
      target.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, []);

  const handleCarouselScroll = useCallback(() => {
    const container = carouselRef.current;
    if (!container) return;
    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const distance = Math.abs(containerCenter - cardCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setActiveSlide(closestIndex);
  }, []);

  return (
    <section
      id="confort"
      data-reveal
      className="relative overflow-hidden py-16 sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#89B6E8]/25 bg-[#0E131F]/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#89B6E8]">
            <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Cabina &amp; Confort Neo-Luxury</span>
          </div>

          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F6FA] sm:text-4xl lg:text-5xl">
            Lujo silencioso que{' '}
            <span className="font-serif font-normal italic text-[#89B6E8]">
              se siente al instante
            </span>
          </h2>

          <p className="mt-3 text-[15px] leading-relaxed text-[#C5D0E2] sm:text-base">
            Con 2.770 mm entre ejes, cockpit digital de 14,6&quot; + 9,2&quot;,
            asientos eléctricos de cuero sintético y maletero de 450 L, el{' '}
            {EWIND_COMMERCIAL.modelName} transforma cada trayecto en una cabina
            de primera clase.
          </p>
        </div>

        {/* Mobile Carousel Controls */}
        <div className="mt-8 flex items-center justify-between gap-4 lg:hidden">
          <p className="text-sm font-medium text-[#9AA8C1]">
            Deslizá para recorrer la cabina ({activeSlide + 1}/
            {COMFORT_CARDS.length})
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Tarjeta anterior de confort"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0E131F] text-[#F4F6FA] transition hover:border-[#89B6E8]/50 disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === COMFORT_CARDS.length - 1}
              aria-label="Tarjeta siguiente de confort"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0E131F] text-[#F4F6FA] transition hover:border-[#89B6E8]/50 disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Snap-Scroll Carousel + Desktop Neo-Luxury Bento Grid */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {COMFORT_CARDS.map((card, index) => (
            <article
              key={card.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`group glass-card relative flex w-[84vw] max-w-[340px] shrink-0 snap-center flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:border-[#89B6E8]/35 lg:w-auto lg:max-w-none ${
                BENTO_SPANS[index] ?? 'lg:col-span-6'
              }`}
            >
              {/* Photo Trigger for Lightbox */}
              <button
                type="button"
                onClick={() => openLightbox(index)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#07090F] text-left focus-visible:outline-none"
                aria-label={`Ampliar imagen: ${card.title}`}
              >
                <img
                  src={card.imageSrc}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-[#0B0F1A]/20 to-transparent"
                />

                {/* Top Badges */}
                <div className="absolute left-3.5 right-3.5 top-3.5 flex items-start justify-between gap-2">
                  <span className="rounded-full border border-white/15 bg-[#07090F]/80 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#89B6E8] backdrop-blur-md">
                    {card.tag}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#07090F]/75 text-[#F4F6FA] backdrop-blur-md transition group-hover:border-[#38BDF8]/60 group-hover:text-[#38BDF8]">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>

                {/* Spec Badge Bottom Left */}
                <div className="absolute bottom-3 left-3.5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#89B6E8]/35 bg-[#0E131F]/90 px-3 py-1 font-mono text-xs font-semibold text-[#F4F6FA] backdrop-blur-md">
                    {card.specBadge}
                  </span>
                  {card.luxuryHighlight && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-2.5 py-1 text-[11px] font-semibold text-[#7DD3FC] backdrop-blur-md">
                      <Crown className="h-3 w-3" />
                      {card.luxuryHighlight}
                    </span>
                  )}
                </div>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug text-[#F4F6FA] sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#C5D0E2]">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9AA8C1]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#89B6E8]" />
                    Ficha oficial EWIND
                  </span>
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-semibold text-[#38BDF8] transition hover:text-[#7DD3FC]"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>Ver foto</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Dot Indicators */}
        <div
          className="mt-3 flex items-center justify-center gap-2 lg:hidden"
          role="tablist"
          aria-label="Indicadores de galería de confort"
        >
          {COMFORT_CARDS.map((card, index) => (
            <button
              key={card.id}
              type="button"
              role="tab"
              aria-selected={activeSlide === index}
              aria-label={`Ir a ${card.title}`}
              onClick={() => scrollToSlide(index)}
              className="flex h-11 min-w-[24px] items-center justify-center px-1"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  activeSlide === index
                    ? 'w-7 bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.8)]'
                    : 'w-2 bg-white/25'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Cabin Quick Highlights Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {CABIN_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.value}
                className="glass-obsidian flex items-start gap-3 rounded-2xl p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#89B6E8]/25 bg-[#89B6E8]/10 text-[#89B6E8]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-base font-semibold text-[#F4F6FA]">
                    {item.value}
                  </div>
                  <div className="mt-0.5 text-xs leading-snug text-[#9AA8C1]">
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox with Zoom 2× */}
      {activeCard && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada: ${activeCard.title}`}
          className="fixed inset-0 z-[100] flex flex-col bg-[#04060B]/95 backdrop-blur-2xl"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#38BDF8]">
                  {lightboxIndex + 1} / {COMFORT_CARDS.length}
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-xs text-[#C5D0E2]">
                  {activeCard.specBadge}
                </span>
              </div>
              <p className="mt-0.5 truncate font-display text-sm font-bold text-[#F4F6FA] sm:text-base">
                {activeCard.title}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  isZoomed
                    ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-[#F4F6FA]'
                    : 'border-white/15 bg-white/5 text-[#C5D0E2] hover:border-white/30 hover:text-[#F4F6FA]'
                }`}
                aria-pressed={isZoomed}
                aria-label={isZoomed ? 'Reducir zoom a 1×' : 'Ampliar zoom a 2×'}
              >
                {isZoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4 text-[#38BDF8]" />
                    <span>Zoom 1×</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4 text-[#38BDF8]" />
                    <span>Zoom 2×</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={closeLightbox}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F4F6FA] transition hover:border-white/35 hover:bg-white/10"
                aria-label="Cerrar galería ampliada"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Main Image Viewport */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
            onClick={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
          >
            <div
              className={`relative transition-transform duration-300 ${
                isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              onClick={() => setIsZoomed((z) => !z)}
            >
              <img
                src={activeCard.imageSrc}
                alt={activeCard.title}
                className={`rounded-2xl border border-white/15 shadow-2xl transition-all duration-300 ${
                  isZoomed
                    ? 'w-[185vw] max-w-none sm:w-[145vw] lg:w-[130vw]'
                    : 'max-h-[68vh] w-auto max-w-full object-contain'
                }`}
              />
            </div>

            {/* Desktop/Mobile Prev & Next Floating Controls */}
            <button
              type="button"
              onClick={() => stepLightbox(-1)}
              aria-label="Imagen anterior"
              className="fixed left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#07090F]/85 text-[#F4F6FA] shadow-lg backdrop-blur-md transition hover:border-[#38BDF8] sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => stepLightbox(1)}
              aria-label="Imagen siguiente"
              className="fixed right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#07090F]/85 text-[#F4F6FA] shadow-lg backdrop-blur-md transition hover:border-[#38BDF8] sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Bottom Caption Bar */}
          <div className="border-t border-white/10 bg-[#07090F]/90 px-4 py-3.5 sm:px-6">
            <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
              <p className="text-sm leading-relaxed text-[#C5D0E2]">
                {activeCard.subtitle}
              </p>
              {activeCard.luxuryHighlight && (
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-3 py-1 text-xs font-semibold text-[#7DD3FC]">
                  <Crown className="h-3.5 w-3.5" />
                  {activeCard.luxuryHighlight}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
