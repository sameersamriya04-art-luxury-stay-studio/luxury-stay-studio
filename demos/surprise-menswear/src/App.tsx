import { useCallback, useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandStory from "./components/BrandStory";
import CartDrawer from "./components/CartDrawer";
import Chapters from "./components/Chapters";
import Collections from "./components/Collections";
import Cursor from "./components/Cursor";
import ErrorBoundary from "./components/ErrorBoundary";
import Floating from "./components/Floating";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import Lookbook from "./components/Lookbook";
import Marquee from "./components/Marquee";
import MobileMenu from "./components/MobileMenu";
import Nav from "./components/Nav";
import Products from "./components/Products";
import QuickView from "./components/QuickView";
import SearchOverlay from "./components/SearchOverlay";
import StoreVisit from "./components/StoreVisit";
import WishlistDrawer from "./components/WishlistDrawer";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { ShopProvider } from "./store/shop";

export default function App() {
  const [ready, setReady] = useState(false);
  useSmoothScroll();
  const onLoaded = useCallback(() => setReady(true), []);

  // Safety net: never leave the page waiting on the intro
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 5000);
    return () => window.clearTimeout(t);
  }, []);

  // Re-measure pinned sections once fonts/images settle
  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", onLoad);
    };
  }, [ready]);

  return (
    <ShopProvider>
      <a href="#collections" className="label sr-only z-[300] bg-gold px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Loader onDone={onLoaded} />
      <Cursor />
      <Nav />
      <MobileMenu />
      <main>
        <ErrorBoundary name="Hero" fallback={null}>
          <Hero ready={ready} />
        </ErrorBoundary>
        <ErrorBoundary name="Marquee" fallback={null}>
          <Marquee />
        </ErrorBoundary>
        <ErrorBoundary name="Collections" fallback={null}>
          <Collections />
        </ErrorBoundary>
        <ErrorBoundary name="Chapters" fallback={null}>
          <Chapters />
        </ErrorBoundary>
        <ErrorBoundary name="Products" fallback={null}>
          <Products />
        </ErrorBoundary>
        <ErrorBoundary name="Lookbook" fallback={null}>
          <Lookbook />
        </ErrorBoundary>
        <ErrorBoundary name="BrandStory" fallback={null}>
          <BrandStory />
        </ErrorBoundary>
        <ErrorBoundary name="StoreVisit" fallback={null}>
          <StoreVisit />
        </ErrorBoundary>
      </main>
      <Footer />
      <ErrorBoundary name="CartDrawer" fallback={null}>
        <CartDrawer />
      </ErrorBoundary>
      <ErrorBoundary name="WishlistDrawer" fallback={null}>
        <WishlistDrawer />
      </ErrorBoundary>
      <ErrorBoundary name="SearchOverlay" fallback={null}>
        <SearchOverlay />
      </ErrorBoundary>
      <ErrorBoundary name="QuickView" fallback={null}>
        <QuickView />
      </ErrorBoundary>
      <Floating ready={ready} />
    </ShopProvider>
  );
}
