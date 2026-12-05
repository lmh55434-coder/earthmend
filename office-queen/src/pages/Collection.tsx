import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Media } from "../components/Media";
import { Sketch } from "../components/Sketch";
import { Marquee, Rise } from "../components/Words";
import { categories, formatPrice, getCategory, pick, productsIn, sequence, productUrl, type MediaRole, type Product } from "../data/products";
import { usePageMeta } from "../lib/meta";
import { useScrollProgress } from "../lib/scroll";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export default function Collection() {
  const { category = "" } = useParams();
  const cat = getCategory(category);
  const items = cat ? productsIn(cat.slug) : [];
  usePageMeta(cat?.title ?? "Not found", cat ? `${cat.headline} ${cat.intro}` : "", `/${category}`);
  const ref = useScrollProgress<HTMLElement>();
  if (!cat) return <Navigate to="/" replace />;
  const others = categories.filter((c) => c.slug !== cat.slug);

  return (
    <>
      <header ref={ref} className="chero">
        <div className="chero__ghosts" aria-hidden="true">
          {items.map((p, i) => (
            pick(p, "mockup").flat ? (
              <img key={p.slug} src={`${import.meta.env.BASE_URL.replace(/\/$/, "")}${pick(p, "mockup").src}`} alt="" className={`chero__ghost chero__ghost--img chero__ghost--${i}`} />
            ) : (
              <Sketch key={p.slug} kind={p.sketch} className={`chero__ghost chero__ghost--${i}`} />
            )
          ))}
        </div>
        <p className="eyebrow eyebrow--gold">
          The Crown Collection · {String(items.length).padStart(2, "0")} {items.length === 1 ? "piece" : "pieces"}
        </p>
        <h1 className="chero__title">{cat.title}</h1>
        <p className="chero__headline">{cat.headline}</p>
        <p className="chero__intro">{cat.intro}</p>
        <nav className="chero__index" aria-label={`${cat.title} in this collection`}>
          {items.map((p, i) => (
            <a key={p.slug} href={`#${p.slug}`}>
              <span>{ROMAN[i]}</span> {p.name}
            </a>
          ))}
        </nav>
      </header>

      {items.map((p, i) => (
        <Chapter key={p.slug} product={p} index={i} />
      ))}

      {others.map((c) => (
        <Link key={c.slug} to={`/${c.slug}`} className="nextcat">
          <span className="eyebrow">Complete the look</span>
          <span className="nextcat__title">
            Continue to <em>{c.title}</em> →
          </span>
          <Marquee items={[c.headline]} className="nextcat__marquee" />
        </Link>
      ))}
    </>
  );
}

const STEPS: { role: MediaRole; label: string }[] = [
  { role: "design", label: "The design" },
  { role: "mockup", label: "The piece" },
  { role: "model", label: "On the body" },
  { role: "film", label: "In motion" },
];

/**
 * Each product is a chapter: a pinned stage of layered media that changes
 * from design drawing → mockup → model → film as the story cards scroll past.
 */
function Chapter({ product: p, index }: { product: Product; index: number }) {
  const [step, setStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tint = p.colours[0].hex;
  const media = sequence(p, STEPS.map((s) => s.role));
  // Use the real photo captions when the product has no drawing or film for a step.
  const label = (i: number) => (media[i].role === STEPS[i].role ? STEPS[i].label : media[i].caption ?? STEPS[i].label);

  // The active step is the last one whose top has passed 62% of the screen height.
  // Computed from scroll position on every frame (not a thin observer band), so the
  // image always matches the text, even after a fast flick or a jump back up.
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const line = window.innerHeight * 0.62;
      let next = 0;
      stepRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < line) next = i;
      });
      setStep((cur) => (cur === next ? cur : next));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const body = (i: number) => {
    switch (i) {
      case 0:
        return (
          <>
            <p className="eyebrow">Look {ROMAN[index]} · {label(0)}</p>
            <Rise text={p.name} className="chapter__name" />
            <p className="chapter__epithet">{p.epithet}</p>
          </>
        );
      case 1:
        return (
          <>
            <p className="eyebrow">{label(1)}</p>
            <p className="chapter__text">{p.story}</p>
          </>
        );
      case 2:
        return (
          <>
            <p className="eyebrow">{label(2)}</p>
            <ul className="chapter__details">
              {p.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </>
        );
      default:
        return (
          <>
            <p className="eyebrow">{label(3)}</p>
            <p className="chapter__price">{formatPrice(p.price)}</p>
            <div className="swatches swatches--static" aria-label="Colours">
              {p.colours.map((c) => (
                <span key={c.name} style={{ background: c.hex }} title={c.name} />
              ))}
            </div>
            <p className="chapter__sizes">Sizes {p.sizes.join(" · ")}</p>
            <Link to={productUrl(p)} className="btn btn--gold">
              Discover the piece
            </Link>
          </>
        );
    }
  };

  return (
    <section id={p.slug} className={`chapter ${index % 2 ? "chapter--flip" : ""}`} aria-label={p.name}>
      <div className="chapter__stage">
        {STEPS.map((s, i) => (
          <div key={s.role} className={`chapter__layer ${i <= step ? "is-on" : ""} ${i === step ? "is-top" : ""}`}>
            {media[i].flat ? (
              <Media item={media[i]} sketch={p.sketch} className="chapter__flat" eager sizes="(max-width: 900px) 100vw, 58vw" />
            ) : media[i].src && media[i].kind === "image" ? (
              <>
                {/* Whole photo, uncropped, over a blurred wash of itself. */}
                <Media item={media[i]} sketch={p.sketch} className="chapter__wash" sizes="400px" />
                <Media item={media[i]} sketch={p.sketch} className="chapter__fit" sizes="(max-width: 900px) 100vw, 40vw" />
              </>
            ) : (
              <Media item={media[i]} sketch={p.sketch} tint={tint} sizes="(max-width: 900px) 100vw, 58vw" />
            )}
          </div>
        ))}
        <span className="chapter__roman" aria-hidden="true">{ROMAN[index]}</span>
        <ol className="chapter__dots" aria-hidden="true">
          {STEPS.map((s, i) => (
            <li key={s.role} className={i === step ? "is-on" : ""}>
              {label(i)}
            </li>
          ))}
        </ol>
        {/* Phones: one caption panel under the photo, switching with it. */}
        <div className="chapter__caption">
          {STEPS.map((st, i) => (
            <div key={st.role} className={`chapter__cap ${i === step ? "is-on" : ""}`}>
              {body(i)}
            </div>
          ))}
        </div>
      </div>

      <div className="chapter__story">
        {STEPS.map((st, i) => (
          <div key={st.role} className="chapter__step" data-step={i} ref={(el) => (stepRefs.current[i] = el)}>
            {body(i)}
          </div>
        ))}
      </div>
    </section>
  );
}
