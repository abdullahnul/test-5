import React from 'react';
import { Cpu, Zap, ShieldCheck, Sparkles, ArrowRight, Wrench } from 'lucide-react';
import { Language } from '../types';
import { i18n } from '../data/i18n';
import heroPcImg from '../assets/images/quietcore_hero_pc_1784924630547.jpg';

interface HeroSectionProps {
  language: Language;
  onOpenBuilder: () => void;
  productsCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onOpenBuilder,
  productsCount,
}) => {
  const t = i18n[language];

  return (
    <section className="relative pt-8 pb-10 sm:pt-12 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-600 dark:text-teal-400 text-xs font-semibold tracking-wide uppercase mb-4 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
              <span>{t.eyebrow}</span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 font-display leading-[1.1] mb-4 sm:mb-6">
              {language === 'en' ? (
                <>
                  Parts, without the{' '}
                  <span className="bg-gradient-to-r from-teal-400 via-indigo-400 to-amber-400 bg-clip-text text-transparent">
                    noise
                  </span>
                  .
                </>
              ) : (
                <>
                  قطع حاسوب،{' '}
                  <span className="bg-gradient-to-r from-teal-400 via-indigo-400 to-amber-400 bg-clip-text text-transparent">
                    بلا ضجيج
                  </span>
                  .
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6 sm:mb-8 font-normal max-w-2xl">
              {t.heroSub}
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
              <button
                onClick={onOpenBuilder}
                className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/20 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Wrench className="w-4 h-4" />
                <span>{t.pcBuilder}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>

              <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 pl-2">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-400" />
                  {language === 'en' ? 'Verified Specs' : 'مواصفات موثوقة'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-400" />
                  {language === 'en' ? 'Wattage Calculator' : 'حساب أوتوماتيكي للطاقة'}
                </span>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/80 max-w-lg">
              <div>
                <span className="block text-xl sm:text-2xl font-bold font-mono text-slate-900 dark:text-slate-100">
                  {productsCount}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {t.statParts}
                </span>
              </div>
              <div className="border-x border-slate-200/60 dark:border-slate-800/80 px-4">
                <span className="block text-xl sm:text-2xl font-bold font-mono text-slate-900 dark:text-slate-100">
                  8
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {t.statCat}
                </span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-bold font-mono text-slate-900 dark:text-slate-100">
                  $69–$999
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {t.statRange}
                </span>
              </div>
            </div>
          </div>

          {/* Hero Image Showcase Column */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-slate-900 group">
              <img
                src={heroPcImg}
                alt="QuietCore PC Showcase"
                referrerPolicy="no-referrer"
                className="w-full h-80 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-700/50 flex items-center justify-between text-xs text-slate-200 font-mono">
                <span className="flex items-center gap-1.5 font-bold text-teal-400">
                  <Sparkles className="w-4 h-4" />
                  {language === 'en' ? 'Ultra Quiet Custom Build' : 'تجميعة صامتة فائقة الأداء'}
                </span>
                <span className="text-slate-400">abdullah pc Spec #01</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
