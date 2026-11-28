import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { categories, productsIn } from "../data/products";
import { useBag } from "../lib/bag";
import { Sketch } from "./Sketch";

export function Nav() {
  const { count, setOpen } = useBag();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menu);
  }, [menu]);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 400);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links = [{ to: "/", label: "Home" }, ...categories.map((c) => ({ to: `/${c.slug}`, label: c.title }))];

  return (
    <>
      <header className={`nav ${scrolled ? "nav--solid" : ""} ${hidden && !menu ? "nav--hidden" : ""} ${menu ? "nav--menu" : ""}`}>
        <button className="nav__burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <span /><span />
        </button>
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className="nav__link">
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/" className="nav__mark" aria-label="Office Queen home">
          Office <span>Queen</span>
        </Link>
        <button className="nav__bag" onClick={() => setOpen(true)} aria-label={`Bag, ${count} items`}>
          Bag <sup>{count}</sup>
        </button>
      </header>

      <div className={`menu ${menu ? "menu--open" : ""}`} aria-hidden={!menu}>
        <ul>
          {links.map((l, i) => {
            const cat = categories.find((c) => `/${c.slug}` === l.to);
            const first = cat ? productsIn(cat.slug)[0] : undefined;
            return (
              <li key={l.to} style={{ transitionDelay: `${120 + i * 70}ms` }}>
                <Link to={l.to} tabIndex={menu ? 0 : -1}>
                  <span className="menu__num">0{i + 1}</span>
                  {l.label}
                  {first && <Sketch kind={first.sketch} className="menu__sketch" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="menu__foot">Lead like a queen</p>
      </div>
    </>
  );
}
