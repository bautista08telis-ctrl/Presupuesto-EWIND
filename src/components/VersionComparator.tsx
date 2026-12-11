import React, { useMemo, useState } from 'react';
import {
  Check,
  Crown,
  FileSpreadsheet,
  Filter,
  Minus,
  Printer,
  RotateCcw,
  Ruler,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  EWIND_CATEGORIES,
  EWIND_COMMERCIAL,
  EWIND_SPECS,
  type EwindSpecRow,
  type EwindVersionId,
  type SpecCategoryId,
  type SpecValue,
} from '../config/ewindSpecs';

export interface VersionComparatorProps {
  selectedVersion: EwindVersionId;
  onSelectVersion: (version: EwindVersionId) => void;
  onPrint: () => void;
}

const CAD_DIMENSIONS = [
  { label: 'Largo × Ancho × Alto', value: '4640 × 1870 × 1685 mm' },
  { label: 'Entre ejes', value: '2770 mm' },
  { label: 'Despeje mínimo', value: '160 mm' },
  { label: 'Maletero', value: '450 L' },
  { label: 'Neumáticos', value: '235/50 R19' },
  { label: 'Diámetro de giro', value: '11,5 m' },
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function isSpecDifferent(row: EwindSpecRow): boolean {
  return row.comfort !== row.luxury;
}

const SpecCellValue: React.FC<{
  value: SpecValue;
  isLuxuryCol: boolean;
  isDifferent: boolean;
}> = ({ value, isLuxuryCol, isDifferent }) => {
  if (value === true) {
    return (
      <span
        aria-label="Incluido"
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full border ${
          isLuxuryCol && isDifferent
            ? 'border-[#38BDF8]/60 bg-[#38BDF8]/20 text-[#7DD3FC]'
            : 'border-emerald-400/35 bg-emerald-400/15 text-emerald-300'
        }`}
      >
        <Check className="h-4 w-4 stroke-[2.5]" />
      </span>
    );
  }

  if (value === false) {
    return (
      <span
        aria-label="No incluido"
        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#64748B]"
      >
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }

  return (
    <span
      className={`block text-center font-mono text-[11px] font-medium leading-snug [overflow-wrap:anywhere] sm:text-[13px] ${
        isLuxuryCol && isDifferent ? 'text-[#7DD3FC]' : 'text-[#E8EEF7]'
      }`}
    >
      {value}
    </span>
  );
};

export const VersionComparator: React.FC<VersionComparatorProps> = ({
  selectedVersion,
  onSelectVersion,
  onPrint,
}) => {
  const [onlyDifferences, setOnlyDifferences] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<SpecCategoryId | 'all'>(
    'all',
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  const totalSpecsCount = EWIND_SPECS.length;

  const totalDifferencesCount = useMemo(
    () => EWIND_SPECS.filter(isSpecDifferent).length,
    [],
  );

  const normalizedQuery = useMemo(
    () => normalizeText(searchQuery.trim()),
    [searchQuery],
  );

  const matchesSearchAndDiff = useMemo(() => {
    return EWIND_SPECS.filter((row) => {
      if (onlyDifferences && !isSpecDifferent(row)) return false;
      if (!normalizedQuery) return true;
      const haystack = normalizeText(
        `${row.label} ${String(row.comfort)} ${String(row.luxury)}`,
      );
      return haystack.includes(normalizedQuery);
    });
  }, [onlyDifferences, normalizedQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<SpecCategoryId, number> = {
      parametros: 0,
      propulsion: 0,
      conduccion: 0,
      seguridad: 0,
      diseno: 0,
      confort: 0,
      herramientas: 0,
    };
    matchesSearchAndDiff.forEach((row) => {
      counts[row.category] += 1;
    });
    return counts;
  }, [matchesSearchAndDiff]);

  const groupedCategories = useMemo(() => {
    return EWIND_CATEGORIES.filter(
      (cat) => activeCategory === 'all' || cat.id === activeCategory,
    )
      .map((cat) => ({
        category: cat,
        rows: matchesSearchAndDiff.filter((row) => row.category === cat.id),
      }))
      .filter((group) => group.rows.length > 0);
  }, [activeCategory, matchesSearchAndDiff]);

  const visibleCount = useMemo(
    () => groupedCategories.reduce((sum, group) => sum + group.rows.length, 0),
    [groupedCategories],
  );

  const hasActiveFilters =
    onlyDifferences || activeCategory !== 'all' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setOnlyDifferences(false);
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <section
      id="ficha"
      data-reveal
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#89B6E8]/25 bg-[#0E131F]/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#89B6E8]">
              <FileSpreadsheet className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>Ficha Técnica Oficial Completa</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F6FA] sm:text-4xl lg:text-5xl">
              Comfort vs Luxury,{' '}
              <span className="font-serif font-normal italic text-[#89B6E8]">
                ítem por ítem
              </span>
            </h2>

            <p className="mt-3 text-[15px] leading-relaxed text-[#C5D0E2] sm:text-base">
              Todas las {totalSpecsCount} especificaciones oficiales de las 7
              categorías sin recortes. Activá{' '}
              <strong className="text-[#F4F6FA]">Solo diferencias</strong> para
              ver al instante los {totalDifferencesCount} puntos exactos donde
              cambia cada versión.
            </p>
          </div>

          <button
            type="button"
            onClick={onPrint}
            className="no-print inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 self-start rounded-2xl border border-[#89B6E8]/35 bg-[#151C2C] px-5 py-2.5 text-sm font-semibold text-[#F4F6FA] transition hover:border-[#38BDF8] hover:bg-[#1B2438] lg:self-end"
          >
            <Printer className="h-4 w-4 text-[#38BDF8]" />
            <span>Imprimir / PDF</span>
          </button>
        </div>

        {/* Compact CAD Dimension Badge Bar */}
        <div className="mt-7 rounded-2xl border border-[#89B6E8]/20 bg-[#0B0F1A]/85 p-3.5 backdrop-blur-md sm:p-4">
          <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#89B6E8]">
            <Ruler className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Cotas CAD &amp; Dimensiones Exteriores</span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {CAD_DIMENSIONS.map((dim) => (
              <div
                key={dim.label}
                className="rounded-xl border border-white/10 bg-[#07090F]/85 px-3 py-2.5"
              >
                <div className="text-[11px] text-[#9AA8C1]">{dim.label}</div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-[#F4F6FA] sm:text-[13px]">
                  {dim.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile-First Interactive Controls Bar */}
        <div className="no-print mt-6 space-y-3 rounded-2xl border border-white/10 bg-[#0E131F]/85 p-3.5 backdrop-blur-xl sm:p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search Box (16px font prevents iOS zoom) */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B9BB6]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar ej. 360°, techo, AEB, V2L..."
                aria-label="Buscar especificación técnica"
                className="min-h-[46px] w-full rounded-xl border border-white/15 bg-[#07090F] pl-10 pr-10 text-base text-[#F4F6FA] placeholder-[#7C8CA8] transition focus:border-[#38BDF8] focus:outline-none sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#9AA8C1] hover:bg-white/10 hover:text-[#F4F6FA]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* "Solo diferencias" Toggle Pill */}
            <button
              type="button"
              onClick={() => setOnlyDifferences((prev) => !prev)}
              aria-pressed={onlyDifferences}
              className={`inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                onlyDifferences
                  ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-[#F4F6FA] shadow-glow-plasma'
                  : 'border-white/15 bg-[#07090F] text-[#C5D0E2] hover:border-[#89B6E8]/45 hover:text-[#F4F6FA]'
              }`}
            >
              <Filter className="h-4 w-4 text-[#38BDF8]" />
              <span>Solo diferencias</span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-xs ${
                  onlyDifferences
                    ? 'bg-[#38BDF8] text-[#07090F]'
                    : 'bg-white/10 text-[#89B6E8]'
                }`}
              >
                {totalDifferencesCount}
              </span>
            </button>
          </div>

          {/* Category Filter Pills */}
          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5 lg:flex-wrap lg:overflow-visible"
            role="tablist"
            aria-label="Filtrar por categoría técnica"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                activeCategory === 'all'
                  ? 'border-[#89B6E8]/60 bg-[#151C2C] text-[#F4F6FA]'
                  : 'border-white/10 bg-[#07090F]/70 text-[#9AA8C1] hover:border-white/25 hover:text-[#F4F6FA]'
              }`}
            >
              <span>Todas</span>
              <span className="font-mono text-[11px] text-[#89B6E8]">
                ({matchesSearchAndDiff.length})
              </span>
            </button>

            {EWIND_CATEGORIES.map((category) => {
              const count = categoryCounts[category.id];
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    isSelected
                      ? 'border-[#38BDF8]/65 bg-[#151C2C] text-[#F4F6FA]'
                      : 'border-white/10 bg-[#07090F]/70 text-[#9AA8C1] hover:border-white/25 hover:text-[#F4F6FA]'
                  }`}
                >
                  <span>{category.title}</span>
                  <span className="font-mono text-[11px] text-[#7DD3FC]">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Results Counter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-xs text-[#9AA8C1]">
            <span>
              Mostrando <strong className="text-[#F4F6FA]">{visibleCount}</strong>{' '}
              de {totalSpecsCount} ítems oficiales
              {onlyDifferences ? ' · Solo diferencias entre versiones' : ''}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-[#38BDF8] hover:text-[#7DD3FC]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restablecer filtros</span>
              </button>
            )}
          </div>
        </div>

        {/* Comparison Table Container (Zero Horizontal Overflow at 390px) */}
        <div className="mt-5 rounded-3xl border border-white/10 bg-[#0B0F1A]/90 shadow-obsidian-card">
          {/* Sticky Comparison Column Header */}
          <div className="sticky top-14 z-20 grid grid-cols-[minmax(0,1.42fr)_minmax(0,0.79fr)_minmax(0,0.79fr)] items-stretch rounded-t-3xl border-b border-white/15 bg-[#0B0F1A]/95 backdrop-blur-xl sm:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div className="flex items-center px-3 py-3 sm:px-5">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#89B6E8]">
                  Especificación
                </div>
                <div className="text-xs text-[#9AA8C1]">
                  7 secciones oficiales
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectVersion('comfort')}
              aria-pressed={selectedVersion === 'comfort'}
              className={`flex min-h-[54px] flex-col items-center justify-center border-l border-white/10 px-1.5 py-2.5 text-center transition sm:px-4 ${
                selectedVersion === 'comfort'
                  ? 'bg-[#89B6E8]/15 text-[#F4F6FA]'
                  : 'hover:bg-white/[0.04]'
              }`}
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#89B6E8] sm:text-xs">
                Comfort
              </span>
              <span className="font-mono text-[12px] font-bold text-[#F4F6FA] sm:text-sm">
                $27.990
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectVersion('luxury')}
              aria-pressed={selectedVersion === 'luxury'}
              className={`flex min-h-[54px] flex-col items-center justify-center rounded-tr-3xl border-l border-white/10 px-1.5 py-2.5 text-center transition sm:px-4 ${
                selectedVersion === 'luxury'
                  ? 'bg-[#38BDF8]/18 text-[#F4F6FA]'
                  : 'hover:bg-white/[0.04]'
              }`}
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#38BDF8] sm:text-xs">
                <Crown className="h-3 w-3 shrink-0" />
                <span>Luxury</span>
              </span>
              <span className="font-mono text-[12px] font-bold text-[#F4F6FA] sm:text-sm">
                $30.990
              </span>
            </button>
          </div>

          {/* Spec Categories & Literal Rows */}
          {groupedCategories.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-[#89B6E8]" />
              <p className="mt-3 font-display text-lg font-bold text-[#F4F6FA]">
                No encontramos coincidencias para &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[#9AA8C1]">
                Probá buscar términos como &ldquo;360°&rdquo;, &ldquo;AEB&rdquo;,
                &ldquo;V2L&rdquo;, &ldquo;techo&rdquo; o &ldquo;batería&rdquo;.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#38BDF8]/50 bg-[#38BDF8]/15 px-4 py-2 text-sm font-semibold text-[#F4F6FA]"
              >
                <RotateCcw className="h-4 w-4 text-[#38BDF8]" />
                <span>Ver las {totalSpecsCount} especificaciones</span>
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {groupedCategories.map(({ category, rows }, catIndex) => (
                <div key={category.id}>
                  {/* Category Band */}
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#111829] px-3.5 py-3 sm:px-5">
                    <div>
                      <h3 className="font-display text-sm font-bold uppercase tracking-wide text-[#F4F6FA] sm:text-base">
                        <span className="mr-2 font-mono text-xs text-[#38BDF8]">
                          0{catIndex + 1}
                        </span>
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#9AA8C1]">
                        {category.subtitle}
                      </p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-[#07090F]/80 px-2.5 py-0.5 font-mono text-[11px] text-[#89B6E8]">
                      {rows.length} ítems
                    </span>
                  </div>

                  {/* Rows */}
                  <div className="divide-y divide-white/[0.06]">
                    {rows.map((row) => {
                      const diff = isSpecDifferent(row);
                      return (
                        <div
                          key={row.id}
                          className={`grid grid-cols-[minmax(0,1.42fr)_minmax(0,0.79fr)_minmax(0,0.79fr)] items-center transition-colors hover:bg-white/[0.025] sm:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)] ${
                            diff
                              ? 'border-l-2 border-[#38BDF8] bg-[#38BDF8]/[0.03]'
                              : 'border-l-2 border-transparent'
                          }`}
                        >
                          {/* Label */}
                          <div className="min-w-0 px-3 py-3 sm:px-5 sm:py-3.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="break-words text-[13.5px] font-medium leading-snug text-[#EEF3FA] sm:text-[15px]">
                                {row.label}
                              </span>
                              {diff && (
                                <span className="inline-flex rounded-md border border-[#38BDF8]/35 bg-[#38BDF8]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7DD3FC]">
                                  Dif.
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Comfort Value */}
                          <div
                            className={`flex h-full min-w-0 items-center justify-center border-l border-white/[0.06] px-1.5 py-3 sm:px-4 ${
                              selectedVersion === 'comfort'
                                ? 'bg-[#89B6E8]/[0.06]'
                                : ''
                            }`}
                          >
                            <SpecCellValue
                              value={row.comfort}
                              isLuxuryCol={false}
                              isDifferent={diff}
                            />
                          </div>

                          {/* Luxury Value */}
                          <div
                            className={`flex h-full min-w-0 items-center justify-center border-l border-white/[0.06] px-1.5 py-3 sm:px-4 ${
                              selectedVersion === 'luxury'
                                ? 'bg-[#38BDF8]/[0.07]'
                                : ''
                            }`}
                          >
                            <SpecCellValue
                              value={row.luxury}
                              isLuxuryCol={true}
                              isDifferent={diff}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Commercial Footnote under Spec Sheet */}
        <p className="mt-4 text-xs leading-relaxed text-[#8B9BB6]">
          {EWIND_COMMERCIAL.priceNote} {EWIND_COMMERCIAL.legalDisclaimer}
        </p>
      </div>
    </section>
  );
};
