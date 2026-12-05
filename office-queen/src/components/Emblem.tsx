const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export function Emblem({ gold, className = "", eager }: { gold?: boolean; className?: string; eager?: boolean }) {
  return (
    <img
      className={`emblem ${className}`}
      src={`${base}/brand/${gold ? "emblem-gold" : "emblem"}.webp`}
      alt=""
      aria-hidden="true"
      width={490}
      height={690}
      loading={eager ? "eager" : "lazy"}
    />
  );
}

export function Crown({ className = "" }: { className?: string }) {
  return (
    <svg className={`crown ${className}`} viewBox="0 0 120 64" aria-hidden="true">
      <defs>
        <linearGradient id="oq-foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a6230" />
          <stop offset="0.35" stopColor="#f5d5ad" />
          <stop offset="0.6" stopColor="#b0874f" />
          <stop offset="1" stopColor="#6e480e" />
        </linearGradient>
      </defs>
      <path d="M10 22 L30 50 L60 14 L90 50 L110 22 L102 58 L18 58 Z" />
      <path d="M60 2 C52 14 52 22 60 30 C68 22 68 14 60 2 Z" />
      <circle cx="10" cy="18" r="4" />
      <circle cx="110" cy="18" r="4" />
    </svg>
  );
}
