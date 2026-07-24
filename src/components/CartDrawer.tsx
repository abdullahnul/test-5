import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Zap,
  Tag,
  CheckCircle2,
} from 'lucide-react';
import { CartItem, Language } from '../types';
import { i18n } from '../data/i18n';

interface CartDrawerProps {
  isOpen: boolean;
  language: Language;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  language,
  cart,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [isCheckedOut, setIsCheckedOut] = useState(false);

  if (!isOpen) return null;

  const t = i18n[language];

  // Calculate Subtotal & Power draw
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const totalWattage = cart.reduce(
    (sum, item) => sum + (item.product.wattage || 0) * item.quantity,
    0
  );

  const discountAmount = discountApplied ? subtotal * 0.1 : 0;
  const tax = (subtotal - discountAmount) * 0.08;
  const grandTotal = subtotal - discountAmount + tax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      promoCode.trim().toUpperCase() === 'QUIET10' ||
      promoCode.trim().toUpperCase() === 'CALM'
    ) {
      setDiscountApplied(true);
    }
  };

  const handleCheckout = () => {
    setIsCheckedOut(true);
    setTimeout(() => {
      onClearCart();
      setIsCheckedOut(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="absolute inset-y-0 ltr:right-0 rtl:left-0 max-w-full flex">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 text-slate-100 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-teal-400" />
              <h2 className="text-lg font-bold font-display">{t.cart}</h2>
              <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                {cart.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Checkout success message overlay */}
          {isCheckedOut ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center mb-4 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold font-display mb-2">Order Confirmed!</h3>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed mb-4">
                {t.checkoutSuccess}
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16 text-slate-500 space-y-3">
                    <ShoppingBag className="w-12 h-12 mx-auto stroke-1 text-slate-600" />
                    <p className="text-sm">{t.cartEmpty}</p>
                  </div>
                ) : (
                  cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-4 p-3 rounded-2xl bg-slate-950/60 border border-slate-800/80"
                    >
                      <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 overflow-hidden flex items-center justify-center text-teal-400 flex-shrink-0">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ShoppingBag className="w-6 h-6" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold font-display text-slate-100 truncate">
                          {product.name}
                        </h4>
                        <span className="text-xs font-mono text-teal-400">
                          ${product.price}
                        </span>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg p-1">
                        <button
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          className="p-1 rounded hover:bg-slate-800 text-slate-400 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-bold px-1 min-w-4 text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          className="p-1 rounded hover:bg-slate-800 text-slate-400 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Remove item */}
                      <button
                        onClick={() => onRemoveItem(product.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Calculations */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-800 bg-slate-950/80 space-y-4">
                  {/* Estimated Power Draw */}
                  {totalWattage > 0 && (
                    <div className="flex items-center justify-between text-xs font-mono px-3 py-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      <span className="flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" />
                        {t.totalWattage}
                      </span>
                      <span className="font-bold">{totalWattage} W</span>
                    </div>
                  )}

                  {/* Promo Form */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Promo code (e.g. CALM)"
                        className="w-full ltr:pl-8 ltr:pr-3 rtl:pr-8 rtl:pl-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      {t.apply}
                    </button>
                  </form>

                  {discountApplied && (
                    <p className="text-[11px] text-teal-400 font-semibold">
                      ✓ {t.discountApplied}
                    </p>
                  )}

                  {/* Summary Details */}
                  <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                    <div className="flex justify-between">
                      <span>{t.subtotal}</span>
                      <span className="font-mono text-slate-200">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>

                    {discountApplied && (
                      <div className="flex justify-between text-teal-400">
                        <span>Discount (10%)</span>
                        <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>{t.estimatedTax}</span>
                      <span className="font-mono text-slate-200">
                        ${tax.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm font-bold text-slate-100 pt-2 border-t border-slate-800">
                      <span>{t.total}</span>
                      <span className="font-mono text-teal-400 font-display">
                        ${grandTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Checkout CTA */}
                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-teal-500/20 transition-all cursor-pointer"
                  >
                    {t.checkout}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
