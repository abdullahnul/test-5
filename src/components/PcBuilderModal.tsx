import React, { useState } from 'react';
import {
  Wrench,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Trash2,
  X,
  ShoppingBag,
  Cpu,
} from 'lucide-react';
import { Category, Language, PCBuild, Product } from '../types';
import { catNames, i18n } from '../data/i18n';
import { products } from '../data/products';
import { ComponentIcon } from './CategoryIcons';

interface PcBuilderModalProps {
  language: Language;
  build: PCBuild;
  onUpdateBuild: (slot: keyof PCBuild, product: Product | undefined) => void;
  onClearBuild: () => void;
  onAddBuildToCart: () => void;
  onClose: () => void;
}

const BUILD_SLOTS: { slot: keyof PCBuild; category: Category }[] = [
  { slot: 'cpu', category: 'cpu' },
  { slot: 'mobo', category: 'mobo' },
  { slot: 'gpu', category: 'gpu' },
  { slot: 'ram', category: 'ram' },
  { slot: 'storage', category: 'storage' },
  { slot: 'cooling', category: 'cooling' },
  { slot: 'psu', category: 'psu' },
];

export const PcBuilderModal: React.FC<PcBuilderModalProps> = ({
  language,
  build,
  onUpdateBuild,
  onClearBuild,
  onAddBuildToCart,
  onClose,
}) => {
  const [selectingSlot, setSelectingSlot] = useState<keyof PCBuild | null>(null);
  const t = i18n[language];

  // Calculate estimated total wattage
  const totalWattage =
    (build.cpu?.wattage || 0) +
    (build.gpu?.wattage || 0) +
    (build.ram?.wattage || 0) +
    (build.storage?.wattage || 0) +
    (build.mobo?.wattage || 0) +
    (build.cooling?.wattage || 0);

  // Recommended PSU capacity (Total Wattage * 1.3 buffer)
  const recommendedPsuWatts = Math.ceil((totalWattage * 1.3) / 50) * 50 || 550;

  // Compatibility Checks
  const warnings: string[] = [];

  // 1. Socket Check (CPU vs Motherboard)
  if (build.cpu && build.mobo && build.cpu.socket !== build.mobo.socket) {
    warnings.push(
      `${t.incompatibleSocket} (${build.cpu.name}: ${build.cpu.socket} vs ${build.mobo.name}: ${build.mobo.socket})`
    );
  }

  // 2. RAM Type Check (Motherboard vs RAM)
  if (build.mobo && build.ram && build.mobo.ramType && build.ram.ramType) {
    if (build.mobo.ramType !== build.ram.ramType) {
      warnings.push(
        `${t.incompatibleRam} (${build.mobo.name}: ${build.mobo.ramType} vs ${build.ram.name}: ${build.ram.ramType})`
      );
    }
  }

  // 3. Power Supply Capacity Check
  if (build.psu) {
    // Extract wattage number from PSU name/specs if wattage attribute is 0
    const psuRating =
      build.psu.name.includes('1000W') ? 1000 : build.psu.name.includes('850W') ? 850 : 750;
    if (totalWattage > psuRating) {
      warnings.push(
        `${t.insufficientPsu} (Draw: ${totalWattage}W > PSU Output: ${psuRating}W)`
      );
    }
  }

  // Total build cost
  const totalCost = Object.values(build).reduce(
    (sum, item) => sum + (item?.price || 0),
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display">{t.builderTitle}</h2>
              <p className="text-xs text-slate-400">{t.builderSub}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Status & Wattage Bar */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Compatibility Summary */}
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
              {warnings.length === 0 ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-teal-400 mb-0.5">
                      {t.compatibilityStatus}
                    </span>
                    <p className="text-xs text-slate-300">{t.compatible}</p>
                  </div>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-0.5">
                      Compatibility Warnings ({warnings.length})
                    </span>
                    <ul className="text-xs text-slate-300 space-y-1">
                      {warnings.map((w, idx) => (
                        <li key={idx}>• {w}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>

            {/* Total Wattage Counter */}
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block mb-1">{t.totalWattage}</span>
                <span className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-1.5">
                  <Zap className="w-5 h-5" />
                  {totalWattage} W
                </span>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-500 block mb-0.5">
                  {t.psuRecommendation}
                </span>
                <span className="text-xs font-mono font-bold text-teal-400">
                  {recommendedPsuWatts}W +
                </span>
              </div>
            </div>
          </div>

          {/* Slots Table */}
          <div className="space-y-3">
            {BUILD_SLOTS.map(({ slot, category }) => {
              const selected = build[slot];

              return (
                <div
                  key={slot}
                  className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950/40 border border-slate-800 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700/60 overflow-hidden flex items-center justify-center text-teal-400 shrink-0">
                      {selected?.imageUrl ? (
                        <img
                          src={selected.imageUrl}
                          alt={selected.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ComponentIcon name={category} className="w-6 h-6" />
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                        {catNames[language][category]}
                      </span>
                      {selected ? (
                        <span className="text-sm font-bold text-slate-100 font-display">
                          {selected.name}
                        </span>
                      ) : (
                        <span className="text-xs italic text-slate-500">
                          No {catNames[language][category]} selected
                        </span>
                      )}
                    </div>
                  </div>

                  {selected ? (
                    <div className="flex items-center gap-4">
                      {selected.socket && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300">
                          {selected.socket}
                        </span>
                      )}
                      {selected.wattage > 0 && (
                        <span className="text-xs font-mono text-amber-400">
                          {selected.wattage}W
                        </span>
                      )}
                      <span className="text-sm font-bold font-display text-teal-400">
                        ${selected.price}
                      </span>
                      <button
                        onClick={() => onUpdateBuild(slot, undefined)}
                        className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
                        title="Remove component"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setSelectingSlot(slot)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white text-xs font-bold transition-all cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t.selectComponent}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-400 block -mb-1">Total System Price</span>
            <span className="text-2xl font-extrabold font-display text-teal-400">
              ${totalCost}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClearBuild}
              className="px-4 py-2 rounded-full text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              {t.clearBuild}
            </button>

            <button
              onClick={onAddBuildToCart}
              disabled={totalCost === 0}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-lg shadow-teal-500/20 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t.addAllToCart}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Component Picker Sub-Modal */}
      {selectingSlot && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-xl max-h-[80vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold">
                Select {catNames[language][selectingSlot as Category]}
              </h3>
              <button
                onClick={() => setSelectingSlot(null)}
                className="p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {products
                .filter((p) => p.cat === selectingSlot)
                .map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      onUpdateBuild(selectingSlot, product);
                      setSelectingSlot(null);
                    }}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-teal-500/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-slate-800 border border-slate-700/60 overflow-hidden shrink-0">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-teal-400">
                            <ComponentIcon name={product.icon} className="w-6 h-6" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-100 group-hover:text-teal-400 transition-colors">
                          {product.name}
                        </h4>
                        <p className="text-xs text-slate-400 font-mono">
                          {language === 'en' ? product.specEn : product.specAr}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-sm font-bold text-teal-400 font-display">
                        ${product.price}
                      </span>
                      <span className="text-[10px] text-slate-500 uppercase font-mono">
                        Select
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
