import { useEffect, useLayoutEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { scrollToTop, startSmoothScroll } from "../lib/scroll";
import { BagDrawer } from "./BagDrawer";
import { Footer } from "./Footer";
import { Intro } from "./Intro";
import { Nav } from "./Nav";
import { Crown } from "./Emblem";

export function Layout() {
  const { pathname } = useLocation();
  useEffect(startSmoothScroll, []);
  useLayoutEffect(scrollToTop, [pathname]);
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
  }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Intro />
      <Nav />
      {/* A burgundy curtain sweeps away on every page change. */}
      {mounted.current && (
        <div className="curtain" key={pathname} aria-hidden="true">
          <Crown />
        </div>
      )}
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <BagDrawer />
    </>
  );
}
