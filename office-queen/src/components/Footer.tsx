import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { categories, productsIn, productUrl } from "../data/products";
import { Emblem } from "./Emblem";

export function Footer() {
  const [joined, setJoined] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: connect to your email platform (Klaviyo, Mailchimp, Shopify…).
    setJoined(true);
  };
  return (
    <footer className="footer">
      <div className="footer__court">
        <Emblem gold className="footer__emblem" />
        <div>
          <p className="eyebrow eyebrow--gold">The Court</p>
          <h2 className="footer__title">
            First to every drop. <em>Never</em> in the crowd.
          </h2>
          {joined ? (
            <p className="footer__thanks">Welcome to the Court. Your invitation is on its way.</p>
          ) : (
            <form className="footer__form" onSubmit={submit}>
              <label className="sr-only" htmlFor="email">Email address</label>
              <input id="email" type="email" required placeholder="Your email address" />
              <button type="submit">Join</button>
            </form>
          )}
        </div>
      </div>

      <div className="footer__cols">
        {categories.map((c) => (
          <div key={c.slug}>
            <p className="eyebrow eyebrow--gold">{c.title}</p>
            <ul>
              {productsIn(c.slug).map((p) => (
                <li key={p.slug}>
                  <Link to={productUrl(p)}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="eyebrow eyebrow--gold">Client care</p>
          <ul>
            <li>Shipping &amp; returns</li>
            <li>Size guide</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow eyebrow--gold">Follow</p>
          <ul>
            <li>Instagram</li>
            <li>TikTok</li>
            <li>Pinterest</li>
          </ul>
        </div>
      </div>

      <p className="footer__giant" aria-hidden="true">Office Queen</p>
      <div className="footer__base">
        <span>© {new Date().getFullYear()} Office Queen</span>
        <span>Lead like a queen</span>
      </div>
    </footer>
  );
}
