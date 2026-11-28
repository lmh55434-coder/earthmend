import { Fragment, type ReactNode } from "react";
import { useReveal, useScrollProgress } from "../lib/scroll";

/** Headline whose words rise into place, one after another, when it enters the screen. */
export function Rise({ text, as: Tag = "h2", className = "", delay = 0 }: { text: string; as?: "h1" | "h2" | "h3" | "p"; className?: string; delay?: number }) {
  const ref = useReveal<HTMLHeadingElement>();
  return (
    <Tag ref={ref as never} className={`rise ${className}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="rise__w" aria-hidden="true">
            <span style={{ transitionDelay: `${delay + i * 60}ms` }}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}

/** A paragraph that lights up word by word as you scroll through it. */
export function ScrollLit({ children, accents = [] }: { children: string; accents?: string[] }) {
  const ref = useScrollProgress<HTMLParagraphElement>();
  const words = children.split(" ");
  return (
    <p ref={ref} className="lit" style={{ ["--n" as string]: words.length }}>
      {words.map((w, i) => (
        <span key={i} className={accents.some((a) => w.toLowerCase().startsWith(a)) ? "lit__w lit__w--gold" : "lit__w"} style={{ ["--i" as string]: i }}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

export function Reveal({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "li" | "figure" }) {
  const ref = useReveal<HTMLDivElement>(0.15);
  return (
    <Tag ref={ref as never} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = items.map((t, i) => (
    <span key={i} className="marquee__item">
      {t}
      <span className="marquee__dot" aria-hidden="true">✦</span>
    </span>
  ));
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}
