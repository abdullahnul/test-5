import React, { useState } from 'react';
import { Star, Zap, Plus, Check, Eye, Wrench } from 'lucide-react';
import { Language, Product } from '../types';
import { catNames, i18n } from '../data/i18n';
import { ComponentIcon } from './CategoryIcons';

interface ProductCardProps {
  product: Product;
  language: Language;
  onAddToCart: (product: Product) => void;
  onAddToBuild: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  isInBuild: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  language,
  onAddToCart,
  onAddToBuild,
  onSelectProduct,
  isInBuild,
}) => {
  const [justAdded, setJustAdded] = useState(false);
  const t = i18n[language];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleAddToBuild = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToBuild(product);
  };

  const specText = language === 'en' ? product.specEn : product.specAr;

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group relative flex flex-col rounded-2xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/90 hover:border-teal-500/50 dark:hover:border-teal-500/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-500/5 cursor-pointer"
    >
      {/* Top Image Box with Gradient Radial background */}
      <div className="relative aspect-4/3 rounded-xl bg-slate-950/20 dark:bg-slate-950 flex items-center justify-center overflow-hidden mb-3 group/img border border-slate-200/50 dark:border-slate-800/80">
        {/* Category Pill */}
        <span className="absolute top-2.5 ltr:left-2.5 rtl:right-2.5 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-900/80 backdrop-blur-md text-teal-300 border border-slate-700/50 shadow-md">
          {catNames[language][product.cat]}
        </span>

        {/* Socket or Form Factor Badge if available */}
        {product.socket && (
          <span className="absolute top-2.5 ltr:right-2.5 rtl:left-2.5 z-10 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-indigo-950/80 backdrop-blur-md text-indigo-300 border border-indigo-500/40 shadow-md">
            {product.socket}
          </span>
        )}

        {/* Real Product Image or SVG Fallback */}
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              // Hide broken image on error and fallback
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="text-teal-500 dark:text-teal-400 group-hover:scale-110 transition-transform duration-300 p-6">
            <ComponentIcon name={product.icon} className="w-20 h-20" />
          </div>
        )}

        {/* Quick View Hover overlay */}
        <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 text-slate-100 text-xs font-semibold shadow-lg border border-slate-700/80">
            <Eye className="w-3.5 h-3.5 text-teal-400" />
            {t.viewDetails}
          </span>
        </div>
      </div>

      {/* Brand & Name */}
      <div className="flex items-start justify-between gap-2 mb-1">
        <div>
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
            {product.brand}
          </span>
          <h4 className="text-base font-bold font-display text-slate-900 dark:text-slate-100 group-hover:text-teal-500 dark:group-hover:text-teal-400 transition-colors line-clamp-1">
            {product.name}
          </h4>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-500 text-xs font-bold">
          <Star className="w-3 h-3 fill-amber-500" />
          <span>{product.rating}</span>
        </div>
      </div>

      {/* Key Specifications */}
      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 line-clamp-2 min-h-8 mb-3 leading-relaxed">
        {specText}
      </p>

      {/* Additional Badges (Power draw) */}
      <div className="flex items-center gap-2 mb-4">
        {product.wattage > 0 ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-500 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
            <Zap className="w-3 h-3" />
            {product.wattage}W
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-teal-500 bg-teal-500/10 px-2 py-0.5 rounded-md">
            Power Supply
          </span>
        )}
      </div>

      {/* Footer / Price & Add Actions */}
      <div className="mt-auto pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between gap-2">
        <div>
          <span className="text-xs text-slate-400 block -mb-1">Price</span>
          <span className="text-lg font-extrabold font-display text-slate-900 dark:text-slate-100">
            ${product.price}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Add to PC Build Button */}
          <button
            onClick={handleAddToBuild}
            title={t.addToBuild}
            className={`p-2 rounded-full border transition-all cursor-pointer ${
              isInBuild
                ? 'bg-indigo-500 text-white border-indigo-500'
                : 'bg-slate-200/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-indigo-500'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
          </button>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              justAdded
                ? 'bg-teal-500 text-slate-950 scale-95'
                : 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 hover:bg-teal-500 dark:hover:bg-teal-400'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>{t.added}</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>{t.add}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
