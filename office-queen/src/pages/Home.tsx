import { Link } from "react-router-dom";
import { Emblem } from "../components/Emblem";
import { Media } from "../components/Media";
import { Marquee, Reveal, Rise, ScrollLit } from "../components/Words";
import { categories, formatPrice, getProduct, pick, pickN, products, productsIn, productUrl, sequence } from "../data/products";
import { heroFilm, manifesto, workday } from "../data/site";
import { SITE, usePageMeta } from "../lib/meta";
import { useScrollProgress } from "../lib/scroll";

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  slogan: SITE.tagline,
  logo: `${SITE.url}/favicon.png`,
};

export default function Home() {
  usePageMeta(SITE.name, SITE.description, "/", orgLd);
  return (
    <>
      <Hero />
      <Manifesto />
      <Statements />
      <Collection />
      <Workday />
      <Loupe />
      <Doors />
      <Closing />
    </>
  );
}

/* 1 — The film opens full-bleed, then folds into an arch as the title parts. */
function Hero() {
  const ref = useScrollProgress<HTMLElement>("pin");
  return (
    <section ref={ref} className="hero" aria-label="Lead like a queen">
      <div className="hero__sticky">
        <div className="hero__frame">
          {heroFilm.src ? (
            <Media item={heroFilm} sketch="blouse" eager />
          ) : (
            <div className="hero__ph" aria-hidden="true">
              <Emblem gold className="hero__ph-emblem" eager />
              <span className="hero__ph-sweep" />
            </div>
          )}
          <div className="hero__shade" />
        </div>
        <h1 className="hero__title">
          <span className="hero__l1">Lead</span>
          <span className="hero__l2">like a</span>
          <span className="hero__l3">Queen</span>
        </h1>
        <p className="hero__kicker">
          <span className="eyebrow eyebrow--gold">The Crown Collection</span>
          Office wear for the woman who was never going to blend in.
        </p>
        <span className="hero__cue" aria-hidden="true">Scroll</span>
      </div>
    </section>
  );
}

/* 2 — The philosophy, lit word by word as you read. */
function Manifesto() {
  return (
    <section className="manifesto">
      <p className="eyebrow">The philosophy</p>
      <ScrollLit accents={["noticed", "both", "unapologetic", "feminine", "precise"]}>{manifesto}</ScrollLit>
      <Emblem className="manifesto__mark" />
    </section>
  );
}

/* 3 — Three lines that slide past one another. */
function Statements() {
  const ref = useScrollProgress<HTMLElement>();
  return (
    <section ref={ref} className="statements" aria-label="Your office. Your rules. Your crown.">
      <p className="statements__line statements__line--a">Your office.</p>
      <p className="statements__line statements__line--b">Your rules.</p>
      <p className="statements__line statements__line--c">
        Your <em>crown.</em>
      </p>
    </section>
  );
}

/* 4 — The collection, laid out like a magazine spread with layers moving at different speeds. */
function Collection() {
  const ref = useScrollProgress<HTMLElement>();
  return (
    <section ref={ref} className="spread">
      <div className="spread__head">
        <p className="eyebrow">Chapter one</p>
        <Rise text="The Crown Collection" className="display" />
        <p className="spread__count">{String(products.length).padStart(2, "0")} pieces</p>
      </div>
      <div className="spread__grid">
        {products.map((p, i) => {
          const [front, swap] = sequence(p, ["mockup", "model"]);
          return (
          <Link key={p.slug} to={productUrl(p)} className={`spread__card spread__card--${i % 3}`}>
            <div className="spread__media">
              <Media item={front} sketch={p.sketch} tint={p.colours[0].hex} sizes="(max-width: 900px) 90vw, 33vw" />
              <Media item={swap} sketch={p.sketch} tint={p.colours[0].hex} className="spread__swap" sizes="(max-width: 900px) 90vw, 33vw" />
            </div>
            <div className="spread__meta">
              <span className="spread__num">{["I", "II", "III", "IV", "V", "VI"][i] ?? i + 1}</span>
              <h3>{p.name}</h3>
              <p>{p.epithet}</p>
              <span className="spread__price">{formatPrice(p.price)}</span>
            </div>
          </Link>
          );
        })}
      </div>
    </section>
  );
}

/* 5 — A day in the life: a pinned horizontal journey from 08:47 to after hours. */
function Workday() {
  const ref = useScrollProgress<HTMLElement>("pin");
  return (
    <section ref={ref} className="day" aria-label="A day in Office Queen">
      <div className="day__sticky">
        <div className="day__horizon" aria-hidden="true">
          <span className="day__sun" />
        </div>
        <div className="day__track">
          <div className="day__intro">
            <p className="eyebrow eyebrow--gold">Chapter two</p>
            <h2 className="display display--light">
              One day.
              <br />
              <em>Every</em> room.
            </h2>
            <p>From the first meeting to the last drink, dressed for whichever room you walk into next.</p>
          </div>
          {workday.map((w, i) => {
            const p = getProduct(w.slug)!;
            return (
              <Link to={productUrl(p)} className="day__panel" key={i}>
                <div className="day__media">
                  <Media item={pickN(p, w.role, w.nth ?? 0)} sketch={p.sketch} tint={p.colours[i % p.colours.length].hex} sizes="(max-width: 900px) 90vw, 40vw" />
                </div>
                <p className="day__time">{w.time}</p>
                <div className="day__copy">
                  <h3>{w.title}</h3>
                  <p>{w.line}</p>
                  <span className="day__wearing">Wearing {p.name} →</span>
                </div>
              </Link>
            );
          })}
          <div className="day__end">
            <Emblem gold className="day__emblem" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 6 — The model, then a circle opens onto the close-up detail. */
function Loupe() {
  const ref = useScrollProgress<HTMLElement>("pin");
  // Feature the first piece with real model photography and a detail shot.
  const real = (x: (typeof products)[number], role: string) => x.media.some((m) => m.role === role && m.src && !m.flat);
  const p = products.find((x) => real(x, "model") && real(x, "detail")) ?? products[0];
  return (
    <section ref={ref} className="loupe" aria-label="Look closer">
      <div className="loupe__sticky">
        <div className="loupe__copy">
          <p className="eyebrow">Chapter three</p>
          <h2 className="display">
            Look <em>closer.</em>
          </h2>
          <p>Every Office Queen piece is finished to be seen from across the room, and admired from right beside you.</p>
          <Link className="link" to={productUrl(p)}>
            Discover {p.name}
          </Link>
        </div>
        <div className="loupe__stage">
          <Media item={pick(p, "model")} sketch={p.sketch} tint={p.colours[0].hex} className="loupe__base" />
          <div className="loupe__lens">
            <Media item={pick(p, "detail")} sketch={p.sketch} tint={p.colours[0].hex} className="loupe__detail" />
          </div>
          {p.callouts.map((c, i) => (
            <span key={i} className="loupe__call" style={{ left: `${c.x}%`, top: `${c.y}%`, ["--d" as string]: i }}>
              <i />
              {c.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7 — Two doors: choose your entrance. */
function Doors() {
  return (
    <section className="doors">
      <Rise text="Choose your entrance." className="doors__title display" />
      <div className="doors__row">
        {categories.map((c) => {
          const first = productsIn(c.slug)[0];
          return (
            <Link key={c.slug} to={`/${c.slug}`} className="door">
              {first && <Media item={pick(first, "model")} sketch={first.sketch} tint={first.colours[0].hex} sizes="50vw" />}
              <span className="door__shade" />
              <span className="door__label">
                <span className="door__count">{String(productsIn(c.slug).length).padStart(2, "0")}</span>
                {c.title}
              </span>
              <span className="door__line">{c.headline}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="closing">
      <Marquee items={["Lead like a queen", "Power looks good on you", "Not just office wear", "A statement"]} />
      <Reveal className="closing__quote">
        <Emblem className="closing__emblem" />
        <blockquote>
          She doesn’t ask for the room.
          <br />
          <em>She enters it.</em>
        </blockquote>
        <p className="signature">
          <span />Lead like a queen<span />
        </p>
      </Reveal>
    </section>
  );
}
