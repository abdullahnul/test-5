import React from 'react';
import { RotateCcw, Filter, Cpu } from 'lucide-react';
import { Category, FilterState, Language } from '../types';
import { catNames, i18n } from '../data/i18n';
import { products } from '../data/products';

interface SidebarFiltersProps {
  filterState: FilterState;
  language: Language;
  onFilterChange: (updates: Partial<FilterState>) => void;
  onResetFilters: () => void;
}

const CATEGORIES: Category[] = [
  'all',
  'cpu',
  'gpu',
  'ram',
  'storage',
  'mobo',
  'psu',
  'cooling',
  'peripherals',
];

const SOCKETS = ['All', 'AM5', 'LGA1700', 'DDR5', 'M.2 2280', 'ATX 3.0'];

export const SidebarFilters: React.FC<SidebarFiltersProps> = ({
  filterState,
  language,
  onFilterChange,
  onResetFilters,
}) => {
  const t = i18n[language];

  // Calculate item counts per category
  const getCategoryCount = (cat: Category) => {
    if (cat === 'all') return products.length;
    return products.filter((p) => p.cat === cat).length;
  };

  return (
    <aside className="w-full lg:w-64 flex-shrink-0 space-y-6">
      {/* Category Panel */}
      <div className="p-5 rounded-2xl bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/90 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-teal-500" />
            {t.filterCat}
          </h3>
        </div>

        <div className="space-y-1">
          {CATEGORIES.map((cat) => {
            const isSelected = filterState.category === cat;
            const count = getCategoryCount(cat);
            const label = cat === 'all' ? t.all : catNames[language][cat];

            return (
              <button
                key={cat}
                onClick={() => onFilterChange({ category: cat })}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-teal-500/15 border border-teal-500/40 text-teal-600 dark:text-teal-300 font-semibold shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <span>{label}</span>
                <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Panel */}
      <div className="p-5 rounded-2xl bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/90 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          {t.filterPrice}
        </h3>

        <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-700 dark:text-slate-300 mb-3">
          <span>${filterState.minPrice}</span>
          <span>${filterState.maxPrice}</span>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">
              Min Price (${filterState.minPrice})
            </label>
            <input
              type="range"
              min="0"
              max="1000"
              step="10"
              value={filterState.minPrice}
              onChange={(e) =>
                onFilterChange({
                  minPrice: Math.min(Number(e.target.value), filterState.maxPrice - 20),
                })
              }
              className="w-full accent-teal-500 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
            />
          </div>

          <div>
            <label className="text-[11px] text-slate-400 block mb-1">
              Max Price (${filterState.maxPrice})
            </label>
            <input
              type="range"
              min="0"
              max="1000"
              step="10"
              value={filterState.maxPrice}
              onChange={(e) =>
                onFilterChange({
                  maxPrice: Math.max(Number(e.target.value), filterState.minPrice + 20),
                })
              }
              className="w-full accent-teal-500 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
            />
          </div>
        </div>
      </div>

      {/* Socket / Interface Filter */}
      <div className="p-5 rounded-2xl bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/90 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-indigo-400" />
          {t.filterSocket}
        </h3>

        <div className="flex flex-wrap gap-1.5">
          {SOCKETS.map((sck) => {
            const isSelected =
              sck === 'All'
                ? filterState.socket === ''
                : filterState.socket === sck;
            return (
              <button
                key={sck}
                onClick={() =>
                  onFilterChange({ socket: sck === 'All' ? '' : sck })
                }
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-500 text-white shadow-xs'
                    : 'bg-slate-200/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {sck === 'All' ? t.allSockets : sck}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reset Filters CTA */}
      <button
        onClick={onResetFilters}
        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-500 hover:text-teal-500 dark:text-slate-400 dark:hover:text-teal-400 hover:bg-slate-200/50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer border border-transparent hover:border-slate-300 dark:hover:border-slate-800"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>{t.reset}</span>
      </button>
    </aside>
  );
};
