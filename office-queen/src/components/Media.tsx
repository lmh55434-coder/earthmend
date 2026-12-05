import { useEffect, useRef, type CSSProperties } from "react";
import type { MediaItem, Sketch as SketchKind } from "../data/products";
import { Sketch } from "./Sketch";

const WIDTHS = [640, 1080, 1600];
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const url = (p: string) => (p.startsWith("/") ? base + p : p);
const stem = (src: string) => url(src).replace(/\.[a-z0-9]+$/i, "");

interface Props {
  item: MediaItem;
  sketch: SketchKind;
  /** Garment colour used by placeholders. */
  tint?: string;
  sizes?: string;
  className?: string;
  eager?: boolean;
  style?: CSSProperties;
}

/**
 * Renders a product photo or film with sensible performance defaults:
 * lazy loading, responsive WebP/AVIF when optimised, and videos that only
 * play while on screen. Without a `src`, it renders an editorial placeholder.
 */
export function Media({ item, sketch, tint, sizes = "100vw", className = "", eager, style }: Props) {
  const vref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [item.src]);

  if (item.flat) className = `${className} media--flat`;
  const s = { ...style, ...(tint ? { ["--garment" as string]: tint } : {}), objectPosition: item.focus } as CSSProperties;

  if (!item.src) return <Placeholder item={item} sketch={sketch} className={className} style={s} />;

  if (item.kind === "video") {
    return (
      <video
        ref={vref}
        className={`media ${className}`}
        style={s}
        muted
        loop
        playsInline
        preload={eager ? "auto" : "metadata"}
        poster={item.poster ? url(item.poster) : undefined}
        aria-label={item.alt}
      >
        {item.webm && <source src={url(item.webm)} type="video/webm" />}
        <source src={url(item.src)} type="video/mp4" />
      </video>
    );
  }

  if (item.optimized) {
    const set = (ext: string) => WIDTHS.map((w) => `${stem(item.src!)}-${w}.${ext} ${w}w`).join(", ");
    return (
      <picture>
        {/* VITE_NO_AVIF=1 builds without AVIF, for hosts that only accept JPEG/PNG/WebP. */}
        {!import.meta.env.VITE_NO_AVIF && <source type="image/avif" srcSet={set("avif")} sizes={sizes} />}
        <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
        <img className={`media ${className}`} style={s} src={url(item.src)} alt={item.alt} loading={eager ? "eager" : "lazy"} decoding="async" />
      </picture>
    );
  }
  return <img className={`media ${className}`} style={s} src={url(item.src)} alt={item.alt} loading={eager ? "eager" : "lazy"} decoding="async" />;
}

const roleLabel: Record<MediaItem["role"], string> = {
  film: "Model film",
  model: "Editorial",
  design: "Design drawing",
  mockup: "Product mockup",
  detail: "Detail",
};

function Placeholder({ item, sketch, className, style }: { item: MediaItem; sketch: SketchKind; className: string; style: CSSProperties }) {
  return (
    <div className={`media ph ph--${item.role} ${className}`} style={style} role="img" aria-label={item.alt}>
      <Sketch kind={sketch} />
      {item.role === "film" && <span className="ph__rec" aria-hidden="true" />}
      <span className="ph__label">{roleLabel[item.role]}</span>
    </div>
  );
}
