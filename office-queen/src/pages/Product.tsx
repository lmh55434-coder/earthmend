import { useMemo, useState, type MouseEvent } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Media } from "../components/Media";
import { Rise } from "../components/Words";
import { currency, formatPrice, getCategory, getProduct, pick, products, productUrl, type MediaItem, type Product as P } from "../data/products";
import { useBag } from "../lib/bag";
import { SITE, usePageMeta } from "../lib/meta";
import { useScrollProgress } from "../lib/scroll";

export default function Product() {
  const { category, slug = "" } = useParams();
  const p = getProduct(slug);
  const ld = useMemo(
    () =>
      p && {
        "@context": "https://schema.org",
        "@type": "Product",
        name: p.name,
        description: p.description,
        brand: { "@type": "Brand", name: SITE.name },
        category: p.category,
        color: p.colours.map((c) => c.name).join(", "),
        offers: {
          "@type": "Offer",
          price: p.price,
          priceCurrency: currency.code,
          availability: "https://schema.org/InStock",
          url: SITE.url + productUrl(p),
        },
      },
    [p]
  );
  usePageMeta(p?.name ?? "Not found", p ? `${p.epithet} ${p.story}` : "", p ? productUrl(p) : "/", ld || undefined);
  if (!p || p.category !== category) return <Navigate to="/" replace />;
  return <ProductView key={p.slug} p={p} />;
}

function ProductView({ p }: { p: P }) {
  const [colour, setColour] = useState(p.colours[0]);
  const tint = colour.hex;
  const gallery = p.media.filter((m) => m.role !== "film" && (!m.colour || m.colour === colour.name));
  return (
    <>
      <FilmHero p={p} tint={tint} colour={colour.name} />
      <section className="atelier">
        <div className="atelier__gallery">
          {gallery.map((m, i) => (
            <GalleryItem key={i} item={m} p={p} tint={tint} wide={i % 3 === 0} />
          ))}
        </div>
        <Panel p={p} colour={colour} setColour={setColour} />
      </section>
      <Pairing p={p} />
      <More p={p} />
    </>
  );
}

/* The film plays full-bleed, then pushes in while a circle opens onto the close-up detail. */
function FilmHero({ p, tint, colour }: { p: P; tint: string; colour: string }) {
  const ref = useScrollProgress<HTMLElement>("pin");
  const [first, ...rest] = p.name.split(" ");
  return (
    <section ref={ref} className="phero">
      <div className="phero__sticky">
        <div className="phero__film">
          <Media item={pick(p, "film", colour)} sketch={p.sketch} tint={tint} eager />
        </div>
        <div className="phero__detail">
          <Media item={pick(p, "detail", colour)} sketch={p.sketch} tint={tint} />
        </div>
        <div className="phero__shade" />
        <nav className="phero__crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to={`/${p.category}`}>{p.category}</Link>
        </nav>
        <h1 className="phero__name">
          <span>{first}</span> <em>{rest.join(" ")}</em>
        </h1>
        <p className="phero__epithet">{p.epithet}</p>
        <p className="phero__reveal" aria-hidden="true">The detail</p>
      </div>
    </section>
  );
}

/* Hover (or tap) any gallery image for a magnifying loupe. */
function GalleryItem({ item, p, tint, wide }: { item: MediaItem; p: P; tint: string; wide: boolean }) {
  const [on, setOn] = useState(false);
  const move = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <figure className={`gitem ${wide ? "gitem--wide" : ""} ${on ? "gitem--zoom" : ""} reveal is-in`} onMouseMove={move} onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)}>
      <Media item={item} sketch={p.sketch} tint={tint} sizes={wide ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 50vw, 30vw"} />
      {item.kind === "image" && (
        <div className="gitem__lens" aria-hidden="true">
          <Media item={item} sketch={p.sketch} tint={tint} />
        </div>
      )}
      {item.caption && <figcaption>{item.caption}</figcaption>}
    </figure>
  );
}

function Panel({ p, colour, setColour }: { p: P; colour: P["colours"][number]; setColour: (c: P["colours"][number]) => void }) {
  const { add } = useBag();
  const [size, setSize] = useState<string | null>(null);
  const [warn, setWarn] = useState(false);
  const [openTab, setOpenTab] = useState<string | null>("Details");
  const tabs: [string, JSX.Element][] = [
    ["Details", <ul>{p.details.map((d) => <li key={d}>{d}</li>)}</ul>],
    ["Fabric & care", <p>{p.fabric} {p.care}</p>],
    ["Size & fit", <p>{p.fit}</p>],
    ["Delivery & returns", <p>Complimentary express delivery on orders over {currency.symbol}250. Free returns within 30 days.</p>],
  ];
  const submit = () => {
    if (!size) return setWarn(true);
    add({ slug: p.slug, colour: colour.name, size });
  };
  return (
    <aside className="panel">
      <div className="panel__inner">
        <p className="eyebrow">{getCategory(p.category)?.singular} · The Crown Collection</p>
        <h2 className="panel__name">{p.name}</h2>
        <p className="panel__price">{formatPrice(p.price)}</p>
        <p className="panel__desc">{p.description}</p>
        {p.styling && (
          <p className="panel__styling">
            <span className="eyebrow">Styling</span> {p.styling}
          </p>
        )}

        <fieldset className="panel__group">
          <legend>
            Colour <span>{colour.name}</span>
          </legend>
          <div className="swatches">
            {p.colours.map((c) => (
              <button key={c.name} style={{ background: c.hex }} aria-label={c.name} aria-pressed={c.name === colour.name} onClick={() => setColour(c)} />
            ))}
          </div>
        </fieldset>

        <fieldset className="panel__group">
          <legend>
            Size {warn && !size && <span className="panel__warn">Choose your size</span>}
          </legend>
          <div className="sizes">
            {p.sizes.map((s) => (
              <button key={s} aria-pressed={s === size} onClick={() => setSize(s)}>
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <button className="btn btn--gold btn--block" onClick={submit}>
          Add to bag · {formatPrice(p.price)}
        </button>

        <div className="acc">
          {tabs.map(([t, body]) => (
            <div key={t} className={`acc__item ${openTab === t ? "is-open" : ""}`}>
              <button aria-expanded={openTab === t} onClick={() => setOpenTab(openTab === t ? null : t)}>
                {t}
                <span aria-hidden="true">+</span>
              </button>
              <div className="acc__body">{body}</div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function Pairing({ p }: { p: P }) {
  const partners = p.pairsWith.map((s) => products.find((x) => x.slug === s)).filter(Boolean) as P[];
  if (!partners.length) return null;
  const mate = partners[0];
  return (
    <section className="pair">
      <p className="eyebrow eyebrow--gold">The full reign</p>
      <Rise text="Complete the look." className="display display--light" />
      <div className="pair__row">
        {[p, mate].map((x, i) => (
          <Link key={x.slug} to={productUrl(x)} className="pair__item">
            <Media item={pick(x, "mockup")} sketch={x.sketch} tint={x.colours[0].hex} sizes="40vw" />
            <span className="pair__name">{x.name}</span>
            <span className="pair__price">{formatPrice(x.price)}</span>
            {i === 0 && <span className="pair__plus" aria-hidden="true">+</span>}
          </Link>
        ))}
      </div>
      <p className="pair__total">
        Together <strong>{formatPrice(p.price + mate.price)}</strong>
      </p>
    </section>
  );
}

function More({ p }: { p: P }) {
  const rest = products.filter((x) => x.slug !== p.slug);
  return (
    <section className="more">
      <p className="eyebrow">Also in the court</p>
      <div className="more__row">
        {rest.map((x) => (
          <Link key={x.slug} to={productUrl(x)} className="more__item">
            <div className="more__media">
              <Media item={pick(x, "model")} sketch={x.sketch} tint={x.colours[0].hex} sizes="30vw" />
            </div>
            <span>{x.name}</span>
            <span>{formatPrice(x.price)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
