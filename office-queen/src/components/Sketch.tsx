import type { Sketch as SketchKind } from "../data/products";

/**
 * Fashion-flat line drawings of each silhouette. They stand in for missing
 * photography and also appear as the "design" layer in product stories.
 * Fill colour follows the selected colourway via the --garment variable.
 */
const shapes: Record<SketchKind, JSX.Element> = {
  blouse: (
    <>
      <path className="g-body" d="M72 40 L56 46 Q38 54 33 74 L21 192 L17 232 L34 235 L43 150 L53 112 L55 238 Q100 246 145 238 L147 112 L157 150 L166 235 L183 232 L179 192 L167 74 Q162 54 144 46 L128 40 Q100 62 72 40 Z" />
      <path className="g-line" d="M100 60 L100 238 M17 222 L34 225 M166 225 L183 222 M60 70 Q66 90 58 112 M140 70 Q134 90 142 112" />
      <path className="g-accent" d="M100 54 C84 42 72 58 88 64 C95 66 98 60 100 57 C102 60 105 66 112 64 C128 58 116 42 100 54 Z M98 60 L88 104 L95 101 L100 64 L105 101 L112 104 L102 60" />
      <circle className="g-btn" cx="100" cy="132" r="1.8" /><circle className="g-btn" cx="100" cy="166" r="1.8" /><circle className="g-btn" cx="100" cy="200" r="1.8" />
    </>
  ),
  shell: (
    <>
      <path className="g-body" d="M64 30 L82 30 L84 74 L116 74 L118 30 L136 30 L140 52 Q147 68 158 74 L151 122 Q146 156 153 204 Q100 212 47 204 Q54 156 49 122 L42 74 Q53 68 60 52 Z" />
      <path className="g-line" d="M80 76 Q74 136 82 206 M120 76 Q126 136 118 206 M58 128 Q100 138 142 128" />
      <path className="g-accent" d="M84 74 L116 74" />
    </>
  ),
  trousers: (
    <>
      <path className="g-body" d="M60 24 L140 24 L146 120 L158 252 L112 252 L100 104 L88 252 L42 252 L54 120 Z" />
      <path className="g-accent" d="M60 24 L140 24 L141 40 L59 40 Z" />
      <path className="g-line" d="M80 40 L78 252 M120 40 L122 252 M100 40 L100 96" />
      <circle className="g-btn" cx="100" cy="32" r="2.4" />
    </>
  ),
  dress: (
    <>
      <path className="g-body" d="M76 22 L100 56 L124 22 L142 30 L152 52 L138 58 L134 92 Q130 104 146 120 L54 120 Q70 104 66 92 L62 58 L48 52 L58 30 Z" />
      <path className="g-body" d="M60 120 L140 120 Q146 186 136 250 L64 250 Q54 186 60 120 Z" />
      <path className="g-line" d="M100 56 L100 120 M66 92 Q100 100 134 92" />
    </>
  ),
  pencil: (
    <>
      <path className="g-body" d="M56 46 Q47 92 50 134 Q53 196 62 250 L138 250 Q147 196 150 134 Q153 92 144 46 Z" />
      <path className="g-accent" d="M56 28 L144 28 L144 46 L56 46 Z" />
      <path className="g-line" d="M78 46 L81 84 M122 46 L119 84 M100 250 L100 206" />
      <circle className="g-btn" cx="122" cy="37" r="2.6" /><circle className="g-btn" cx="132" cy="37" r="2.6" />
    </>
  ),
};

export function Sketch({ kind, className = "" }: { kind: SketchKind; className?: string }) {
  return (
    <svg className={`sketch ${className}`} viewBox="0 0 200 260" aria-hidden="true">
      {shapes[kind]}
    </svg>
  );
}
