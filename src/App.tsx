import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SidebarFilters } from './components/SidebarFilters';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PcBuilderModal } from './components/PcBuilderModal';
import { CartDrawer } from './components/CartDrawer';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { products } from './data/products';
import { i18n } from './data/i18n';
import { CartItem, FilterState, Language, PCBuild, Product, Theme } from './types';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('dark');
  const [activeView, setActiveView] = useState<'catalog' | 'builder'>('catalog');

  // Filter state
  const [filterState, setFilterState] = useState<FilterState>({
    search: '',
    category: 'all',
    minPrice: 0,
    maxPrice: 1000,
    socket: '',
    sortBy: 'featured',
  });

  // Cart & PC Build state
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('quietcore_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [pcBuild, setPcBuild] = useState<PCBuild>(() => {
    const saved = localStorage.getItem('quietcore_build');
    return saved ? JSON.parse(saved) : {};
  });

  // Modal overlays
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  // Sync HTML document attributes
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dataset.lang = language;
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Sync local storage
  useEffect(() => {
    localStorage.setItem('quietcore_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('quietcore_build', JSON.stringify(pcBuild));
  }, [pcBuild]);

  // Handlers for cart
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Handlers for PC Build
  const handleAddToBuild = (product: Product) => {
    const slotMap: Record<string, keyof PCBuild> = {
      cpu: 'cpu',
      gpu: 'gpu',
      ram: 'ram',
      storage: 'storage',
      mobo: 'mobo',
      psu: 'psu',
      cooling: 'cooling',
    };

    const slot = slotMap[product.cat];
    if (slot) {
      setPcBuild((prev) => ({ ...prev, [slot]: product }));
      setIsBuilderOpen(true);
    }
  };

  const handleUpdateBuildSlot = (slot: keyof PCBuild, product: Product | undefined) => {
    setPcBuild((prev) => ({ ...prev, [slot]: product }));
  };

  const handleAddBuildToCart = () => {
    Object.values(pcBuild).forEach((product) => {
      if (product) handleAddToCart(product);
    });
    setIsBuilderOpen(false);
    setIsCartOpen(true);
  };

  // Filtered & Sorted products calculation
  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const nameMatch = p.name.toLowerCase().includes(filterState.search.toLowerCase());
      const brandMatch = p.brand.toLowerCase().includes(filterState.search.toLowerCase());
      const specMatch =
        p.specEn.toLowerCase().includes(filterState.search.toLowerCase()) ||
        p.specAr.toLowerCase().includes(filterState.search.toLowerCase());

      const matchSearch = nameMatch || brandMatch || specMatch;
      const matchCategory =
        filterState.category === 'all' || p.cat === filterState.category;
      const matchPrice =
        p.price >= filterState.minPrice && p.price <= filterState.maxPrice;

      const matchSocket =
        !filterState.socket ||
        p.socket === filterState.socket ||
        p.ramType === filterState.socket ||
        p.formFactor?.includes(filterState.socket);

      return matchSearch && matchCategory && matchPrice && matchSocket;
    });

    switch (filterState.sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case 'wattage':
        result = [...result].sort((a, b) => a.wattage - b.wattage);
        break;
      default:
        break;
    }

    return result;
  }, [filterState]);

  const t = i18n[language];
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Check if a product is inside the PC Build
  const isProductInBuild = (product: Product) => {
    return Object.values(pcBuild).some((item) => item?.id === product.id);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-body transition-colors duration-300 relative selection:bg-teal-500/30 selection:text-teal-300">
      {/* Interactive Background Canvas */}
      <BackgroundCanvas theme={theme} />

      {/* Main Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar
          language={language}
          theme={theme}
          activeView={activeView}
          cartCount={totalCartCount}
          searchQuery={filterState.search}
          onSearchChange={(q) => setFilterState((prev) => ({ ...prev, search: q }))}
          onLanguageToggle={() => setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'))}
          onThemeToggle={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onViewChange={(view) => {
            setActiveView(view);
            if (view === 'builder') setIsBuilderOpen(true);
          }}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* Hero Section */}
        <HeroSection
          language={language}
          onOpenBuilder={() => setIsBuilderOpen(true)}
          productsCount={products.length}
        />

        {/* Catalog Section */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex-1 w-full">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Sidebar Filters */}
            <SidebarFilters
              filterState={filterState}
              language={language}
              onFilterChange={(updates) =>
                setFilterState((prev) => ({ ...prev, ...updates }))
              }
              onResetFilters={() =>
                setFilterState({
                  search: '',
                  category: 'all',
                  minPrice: 0,
                  maxPrice: 1000,
                  socket: '',
                  sortBy: 'featured',
                })
              }
            />

            {/* Product Grid & Controls */}
            <div className="flex-1 w-full">
              {/* Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  <span className="font-bold text-slate-900 dark:text-slate-100 font-mono">
                    {filteredProducts.length}
                  </span>{' '}
                  {t.resultsWord}
                </div>

                {/* Sort selector */}
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-slate-400" />
                  <select
                    value={filterState.sortBy}
                    onChange={(e) =>
                      setFilterState((prev) => ({
                        ...prev,
                        sortBy: e.target.value as FilterState['sortBy'],
                      }))
                    }
                    className="px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-teal-500 cursor-pointer"
                  >
                    <option value="featured">{t.sortFeatured}</option>
                    <option value="price-asc">{t.sortAsc}</option>
                    <option value="price-desc">{t.sortDesc}</option>
                    <option value="rating">{t.sortRating}</option>
                    <option value="wattage">{t.sortWattage}</option>
                  </select>
                </div>
              </div>

              {/* Grid or Empty State */}
              {filteredProducts.length === 0 ? (
                <div className="p-12 text-center rounded-3xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 my-8">
                  <Sparkles className="w-10 h-10 mx-auto text-slate-400 mb-3" />
                  <h3 className="text-lg font-bold font-display text-slate-800 dark:text-slate-200 mb-1">
                    {t.emptyTitle}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.emptySub}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      language={language}
                      onAddToCart={handleAddToCart}
                      onAddToBuild={handleAddToBuild}
                      onSelectProduct={setSelectedProduct}
                      isInBuild={isProductInBuild(product)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Modals & Overlays */}
        <ProductDetailModal
          product={selectedProduct}
          language={language}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onAddToBuild={handleAddToBuild}
          isInBuild={selectedProduct ? isProductInBuild(selectedProduct) : false}
        />

        {isBuilderOpen && (
          <PcBuilderModal
            language={language}
            build={pcBuild}
            onUpdateBuild={handleUpdateBuildSlot}
            onClearBuild={() => setPcBuild({})}
            onAddBuildToCart={handleAddBuildToCart}
            onClose={() => setIsBuilderOpen(false)}
          />
        )}

        <CartDrawer
          isOpen={isCartOpen}
          language={language}
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={() => setCart([])}
        />

        {/* Footer */}
        <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-slate-950/60 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
          <div className="max-w-7xl mx-auto px-4">
            <p className="mb-2 font-medium">{t.footer}</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-600 font-mono">
              © {new Date().getFullYear()} abdullah pc. All component specifications verified.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
