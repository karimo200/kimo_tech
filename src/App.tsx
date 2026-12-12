import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ShoppingBag } from 'lucide-react';
import { DEFAULT_BUILDER_SELECTION, PRODUCTS } from './data/products';
import {
  BuilderSelection,
  BundleDeal,
  CartItem,
  OrderRecord,
  PageRoute,
  Product,
  ProductCategory,
} from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductInfoPage } from './components/ProductInfoPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { BuilderPage } from './pages/BuilderPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';

const CART_STORAGE_KEY = 'kitpc_cart_v1';

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [infoProduct, setInfoProduct] = useState<Product>(PRODUCTS[0]);
  const [fastBuyNote, setFastBuyNote] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [builderSelection, setBuilderSelection] = useState<BuilderSelection>(
    DEFAULT_BUILDER_SELECTION
  );

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to empty cart if storage unavailable
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const navigateTo = (page: PageRoute) => {
    if (page !== 'checkout') {
      setFastBuyNote(null);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setToastMsg(`${product.name} added to cart`);
  };

  const handleBuyFast = (product: Product, quantity = 1) => {
    addToCart(product, quantity);
    setFastBuyNote(`Express checkout ready for ${quantity}x ${product.name}`);
    setActivePage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addMultipleToCart = (itemsToAdd: Product[], label: string) => {
    setCart((prev) => {
      const next = [...prev];
      for (const prod of itemsToAdd) {
        const idx = next.findIndex((i) => i.product.id === prod.id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ product: prod, quantity: 1 });
        }
      }
      return next;
    });
    setToastMsg(label);
  };

  const handleAddKitToCart = (kitProducts: Product[]) => {
    addMultipleToCart(kitProducts, `${kitProducts.length}-part kit added to cart`);
  };

  const handleBuyKitFast = (kitProducts: Product[]) => {
    addMultipleToCart(kitProducts, `${kitProducts.length}-part kit added to cart`);
    setFastBuyNote(`Express checkout ready for your ${kitProducts.length}-part custom kit`);
    setActivePage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddBundleToCart = (bundle: BundleDeal, bundleProducts: Product[]) => {
    addMultipleToCart(
      bundleProducts,
      `${bundle.title} added (Save $${bundle.savingsAmount})`
    );
  };

  const handleBuyBundleFast = (bundle: BundleDeal, bundleProducts: Product[]) => {
    addMultipleToCart(
      bundleProducts,
      `${bundle.title} added (Save $${bundle.savingsAmount})`
    );
    setFastBuyNote(`${bundle.title} bundle offer ready · Save $${bundle.savingsAmount}`);
    setActivePage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleSelectBuilderPart = (category: ProductCategory, productId: string) => {
    setBuilderSelection((prev) => {
      const next = { ...prev, [category]: productId };
      const chosen = PRODUCTS.find((p) => p.id === productId);
      if (category === 'Processor' && chosen?.socket) {
        const currentMobo = PRODUCTS.find((p) => p.id === next.Motherboard);
        if (currentMobo && currentMobo.socket !== chosen.socket) {
          const matchingMobo = PRODUCTS.find(
            (p) => p.category === 'Motherboard' && p.socket === chosen.socket
          );
          if (matchingMobo) next.Motherboard = matchingMobo.id;
        }
      }
      if (category === 'Motherboard' && chosen?.socket) {
        const currentCpu = PRODUCTS.find((p) => p.id === next.Processor);
        if (currentCpu && currentCpu.socket !== chosen.socket) {
          const matchingCpu = PRODUCTS.find(
            (p) => p.category === 'Processor' && p.socket === chosen.socket
          );
          if (matchingCpu) next.Processor = matchingCpu.id;
        }
      }
      return next;
    });
  };

  const handleOpenBuilder = () => {
    navigateTo('builder');
  };

  const handleUseInBuilder = (product: Product) => {
    handleSelectBuilderPart(product.category, product.id);
    setToastMsg(`${product.name} loaded into Build Your Kit`);
    navigateTo('builder');
  };

  const handleOpenProductPage = (product: Product) => {
    setInfoProduct(product);
    setActivePage('product-info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderConfirmed = (_order: OrderRecord) => {
    setCart([]);
    setFastBuyNote(null);
  };

  const relatedForInfo = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.id !== infoProduct.id && p.category !== infoProduct.category
      ).slice(0, 3),
    [infoProduct]
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <Navbar
        activePage={activePage}
        cartCount={cartCount}
        onNavigate={navigateTo}
      />

      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage === 'product-info' ? `info-${infoProduct.id}` : activePage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <HomePage
                onOpenProduct={handleOpenProductPage}
                onAddToCart={addToCart}
                onBuyFast={handleBuyFast}
                onAddBundleToCart={handleAddBundleToCart}
                onBuyBundleFast={handleBuyBundleFast}
                onNavigate={navigateTo}
              />
            )}

            {activePage === 'products' && (
              <ProductsPage
                onOpenProduct={handleOpenProductPage}
                onAddToCart={addToCart}
                onBuyFast={handleBuyFast}
              />
            )}

            {activePage === 'builder' && (
              <BuilderPage
                builderSelection={builderSelection}
                onSelectPart={handleSelectBuilderPart}
                onApplyPreset={setBuilderSelection}
                onOpenProduct={handleOpenProductPage}
                onAddKitToCart={handleAddKitToCart}
                onBuyKitFast={handleBuyKitFast}
              />
            )}

            {activePage === 'product-info' && (
              <ProductInfoPage
                product={infoProduct}
                relatedProducts={relatedForInfo}
                onBackToProducts={() => navigateTo('products')}
                onOpenProductInfo={handleOpenProductPage}
                onAddToCart={addToCart}
                onBuyFast={handleBuyFast}
                onUseInBuilder={handleUseInBuilder}
              />
            )}

            {activePage === 'cart' && (
              <CartPage
                items={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                onOpenProduct={handleOpenProductPage}
                onNavigate={navigateTo}
                onOpenBuilder={handleOpenBuilder}
              />
            )}

            {activePage === 'checkout' && (
              <CheckoutPage
                items={cart}
                fastBuyNote={fastBuyNote}
                onOrderConfirmed={handleOrderConfirmed}
                onNavigate={navigateTo}
              />
            )}

            {activePage === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigateTo} />

      {/* Clean Bottom-Right Cart Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            key="cart-toast"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-lg border border-[#E2E8F0] bg-[#0F172A] px-4 py-3 text-xs font-normal text-white shadow-lg"
          >
            <Check className="h-4 w-4 text-[#60A5FA]" />
            <span>{toastMsg}</span>
            <button
              type="button"
              onClick={() => navigateTo('cart')}
              className="inline-flex cursor-pointer items-center gap-1.5 border-l border-white/20 pl-3 font-semibold text-white hover:text-[#93C5FD]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Cart</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
