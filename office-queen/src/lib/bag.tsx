import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct } from "../data/products";

export interface BagLine {
  slug: string;
  colour: string;
  size: string;
  qty: number;
}

interface BagApi {
  lines: BagLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (l: Omit<BagLine, "qty">) => void;
  remove: (i: number) => void;
}

const Ctx = createContext<BagApi | null>(null);
const KEY = "oq-bag";

function load(): BagLine[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as BagLine[]).filter((l) => getProduct(l.slug)) : [];
  } catch {
    return [];
  }
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [open, setOpen] = useState(false);
  useEffect(() => setLines(load()), []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* storage unavailable: the bag still works for this visit */
    }
  }, [lines]);

  const api = useMemo<BagApi>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const total = lines.reduce((n, l) => n + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return {
      lines,
      count,
      total,
      open,
      setOpen,
      add: (l) => {
        setLines((prev) => {
          const i = prev.findIndex((x) => x.slug === l.slug && x.colour === l.colour && x.size === l.size);
          if (i >= 0) return prev.map((x, j) => (j === i ? { ...x, qty: x.qty + 1 } : x));
          return [...prev, { ...l, qty: 1 }];
        });
        setOpen(true);
      },
      remove: (i) => setLines((prev) => prev.filter((_, j) => j !== i)),
    };
  }, [lines, open]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useBag() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useBag outside BagProvider");
  return v;
}
