import { useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice, getProduct, pick, productUrl } from "../data/products";
import { useBag } from "../lib/bag";
import { Media } from "./Media";

export function BagDrawer() {
  const { lines, open, setOpen, remove, total } = useBag();
  const [note, setNote] = useState(false);
  return (
    <div className={`bag ${open ? "bag--open" : ""}`} aria-hidden={!open}>
      <div className="bag__scrim" onClick={() => setOpen(false)} />
      <aside className="bag__panel" aria-label="Your bag">
        <div className="bag__head">
          <p className="eyebrow">Your bag</p>
          <button onClick={() => setOpen(false)} aria-label="Close bag">Close</button>
        </div>
        {lines.length === 0 ? (
          <p className="bag__empty">
            Your bag is waiting for its first <em>statement.</em>
          </p>
        ) : (
          <ul className="bag__lines">
            {lines.map((l, i) => {
              const p = getProduct(l.slug)!;
              const hex = p.colours.find((c) => c.name === l.colour)?.hex;
              return (
                <li key={i}>
                  <Link to={productUrl(p)} onClick={() => setOpen(false)} className="bag__thumb">
                    <Media item={pick(p, "mockup", l.colour)} sketch={p.sketch} tint={hex} sizes="120px" />
                  </Link>
                  <div>
                    <p className="bag__name">{p.name}</p>
                    <p className="bag__meta">
                      {l.colour} · Size {l.size} · Qty {l.qty}
                    </p>
                    <button className="bag__remove" onClick={() => remove(i)}>Remove</button>
                  </div>
                  <p className="bag__price">{formatPrice(p.price * l.qty)}</p>
                </li>
              );
            })}
          </ul>
        )}
        <div className="bag__foot">
          <p>
            <span>Subtotal</span>
            <span>{formatPrice(total)}</span>
          </p>
          {/* TODO: hand the bag to Shopify / Stripe checkout here. */}
          <button className="btn btn--gold" disabled={!lines.length} onClick={() => setNote(true)}>
            Checkout
          </button>
          {note && <p className="bag__note">Online checkout opens at launch. Your bag is saved on this device.</p>}
        </div>
      </aside>
    </div>
  );
}
