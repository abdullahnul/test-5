import React from 'react';
import { Search, ShoppingBag, Globe, Sun, Moon, Wrench, Grid } from 'lucide-react';
import { Language, Theme } from '../types';
import { i18n } from '../data/i18n';

interface NavbarProps {
  language: Language;
  theme: Theme;
  activeView: 'catalog' | 'builder';
  cartCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onLanguageToggle: () => void;
  onThemeToggle: () => void;
  onViewChange: (view: 'catalog' | 'builder') => void;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  theme,
  activeView,
  cartCount,
  searchQuery,
  onSearchChange,
  onLanguageToggle,
  onThemeToggle,
  onViewChange,
  onOpenCart,
}) => {
  const t = i18n[language];

  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/10 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 sm:gap-6">
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => onViewChange('catalog')}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="relative w-10 h-10 rounded-xl bg-teal-500/10 dark:bg-teal-400/10 border border-teal-500/30 flex items-center justify-center text-teal-500 dark:text-teal-400 group-hover:scale-105 transition-transform">
                <svg className="w-6 h-6" viewBox="0 0 30 30" fill="none">
                  <circle cx="15" cy="15" r="10" stroke="currentColor" strokeWidth="1.8" />
                  <path
                    d="M15 5v5M15 20v5M5 15h5M20 15h5M8 8l3.2 3.2M18.8 18.8L22 22M22 8l-3.2 3.2M11.2 18.8L8 22"
                    stroke="#7C8CF8"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <span className="block text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 font-display">
                  {t.brand}
                </span>
                <span className="block text-xs font-medium text-slate-500 dark:text-slate-400 -mt-1">
                  {t.brandTagline}
                </span>
              </div>
            </button>

            {/* View switcher tabs */}
            <nav className="hidden md:flex items-center p-1 bg-slate-200/50 dark:bg-slate-900/90 rounded-full border border-slate-300/30 dark:border-slate-800">
              <button
                onClick={() => onViewChange('catalog')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeView === 'catalog'
                    ? 'bg-teal-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                {t.catalog}
              </button>
              <button
                onClick={() => onViewChange('builder')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeView === 'builder'
                    ? 'bg-indigo-500 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                {t.pcBuilder}
              </button>
            </nav>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md hidden sm:block">
            <div className="relative">
              <Search className="absolute ltr:left-3.5 rtl:right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPh}
                className="w-full ltr:pl-10 ltr:pr-4 rtl:pr-10 rtl:pl-4 py-2 text-xs sm:text-sm bg-slate-100/80 dark:bg-slate-900/90 border border-slate-300/40 dark:border-slate-800 rounded-full text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400 transition-colors"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <button
              onClick={onLanguageToggle}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-200/50 dark:bg-slate-900 border border-slate-300/30 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-500/50 text-xs font-semibold transition-all cursor-pointer"
              title="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-teal-500" />
              <span>{language === 'en' ? 'العربية' : 'EN'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={onThemeToggle}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-200/50 dark:bg-slate-900 border border-slate-300/30 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-500/50 text-xs font-semibold transition-all cursor-pointer"
              title="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Moon className="w-3.5 h-3.5 text-indigo-400" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-amber-500" />
              )}
              <span className="hidden sm:inline">
                {theme === 'dark' ? t.dark : t.light}
              </span>
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-teal-500/10 dark:bg-teal-400/10 border border-teal-500/30 text-teal-600 dark:text-teal-400 hover:bg-teal-500/20 font-semibold text-xs transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">{t.cart}</span>
              {cartCount > 0 && (
                <span className="flex items-center justify-center min-w-5 h-5 px-1 bg-amber-500 text-slate-950 font-bold text-[10px] rounded-full animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile View Toggle & Mobile Search */}
        <div className="flex sm:hidden flex-col gap-2 pb-3 pt-1 border-t border-slate-200/10 dark:border-slate-800">
          <div className="relative w-full">
            <Search className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPh}
              className="w-full ltr:pl-9 ltr:pr-3 rtl:pr-9 rtl:pl-3 py-1.5 text-xs bg-slate-100/80 dark:bg-slate-900/90 border border-slate-300/40 dark:border-slate-800 rounded-full text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onViewChange('catalog')}
              className={`flex items-center justify-center gap-2 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                activeView === 'catalog'
                  ? 'bg-teal-500 text-slate-950'
                  : 'bg-slate-800/40 text-slate-400'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              {t.catalog}
            </button>
            <button
              onClick={() => onViewChange('builder')}
              className={`flex items-center justify-center gap-2 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                activeView === 'builder'
                  ? 'bg-indigo-500 text-white'
                  : 'bg-slate-800/40 text-slate-400'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              {t.pcBuilder}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
