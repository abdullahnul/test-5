import React from 'react';
import { X, Star, Zap, ShieldCheck, CheckCircle2, Wrench, ShoppingBag } from 'lucide-react';
import { Language, Product } from '../types';
import { catNames, i18n } from '../data/i18n';
import { ComponentIcon } from './CategoryIcons';

interface ProductDetailModalProps {
  product: Product | null;
  language: Language;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onAddToBuild: (product: Product) => void;
  isInBuild: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  language,
  onClose,
  onAddToCart,
  onAddToBuild,
  isInBuild,
}) => {
  if (!product) return null;

  const t = i18n[language];
  const details = language === 'en' ? product.detailsEn : product.detailsAr;
  const specText = language === 'en' ? product.specEn : product.specAr;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 ltr:right-4 rtl:left-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Grid */}
        <div className="grid sm:grid-cols-3 gap-6 mb-6">
          {/* Visual Preview */}
          <div className="aspect-square rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden text-teal-400 relative">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            ) : (
              <ComponentIcon name={product.icon} className="w-28 h-28 p-6" />
            )}
          </div>

          {/* Core Info */}
          <div className="sm:col-span-2 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30">
                {catNames[language][product.cat]}
              </span>
              {product.socket && (
                <span className="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {product.socket}
                </span>
              )}
            </div>

            <h3 className="text-2xl font-bold font-display text-slate-100 mb-2">
              {product.name}
            </h3>

            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-500 text-xs font-normal">
                  ({product.reviewsCount} reviews)
                </span>
              </div>

              {product.wattage > 0 && (
                <span className="flex items-center gap-1 text-xs font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
                  <Zap className="w-3.5 h-3.5" />
                  {product.wattage}W
                </span>
              )}
            </div>

            <div className="text-2xl font-extrabold font-display text-teal-400">
              ${product.price}
            </div>
          </div>
        </div>

        {/* Specifications snippet */}
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-teal-300 mb-6">
          {specText}
        </div>

        {/* Overview */}
        <div className="mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Overview
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">{details.overview}</p>
        </div>

        {/* Key Highlights */}
        <div className="mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            {t.highlights}
          </h4>
          <ul className="space-y-2">
            {details.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stock Status & Warranty */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800 mb-6 text-xs">
          <div>
            <span className="block text-slate-500 mb-1">{t.stockStatus}</span>
            <span className="font-semibold text-teal-400">{details.inStock ? t.inStock : t.outOfStock}</span>
          </div>
          <div>
            <span className="block text-slate-500 mb-1">{t.warranty}</span>
            <span className="font-semibold text-slate-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              {details.warranty}
            </span>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            onClick={() => onAddToBuild(product)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer transition-all ${
              isInBuild
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>{isInBuild ? t.inBuild : t.addToBuild}</span>
          </button>

          <button
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs cursor-pointer shadow-lg shadow-teal-500/20 transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t.add}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
