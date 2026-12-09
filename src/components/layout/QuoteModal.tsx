import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";

type QuoteModalProps = {
  open: boolean;
  onClose: () => void;
};

type OptionCard = {
  id: string;
  label: string;
  description: string;
  cta: string;
  href: string;
};

const OPTIONS: OptionCard[] = [
  {
    id: "business",
    label: "For Business",
    description: "Corporate gifting, branded plantable pens and sustainable promotional products.",
    cta: "Get a Business Quote",
    href: "/for-business#build-your-order",
  },
  {
    id: "occasions",
    label: "Special Occasions",
    description: "Personalised plantable pen favours for weddings, birthdays, baby showers and other celebrations.",
    cta: "Explore Special Occasions",
    href: "/special-occasions#enquiry",
  },
];

/**
 * The header CTA's entry point: a lightweight fork in the road between the
 * two enquiry flows the site already has (For Business / Special Occasions)
 * rather than a third form of its own.
 */
export default function QuoteModal({ open, onClose }: QuoteModalProps) {
  const headingId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        className="relative w-full max-w-2xl bg-background p-8 shadow-xl sm:p-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center text-ink transition-colors duration-200 ease-editorial hover:text-moss"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <line x1="2" y1="2" x2="16" y2="16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="16" y1="2" x2="2" y2="16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>

        <div className="text-center">
          <h2 id={headingId} className="text-h2 font-serif">
            Let&rsquo;s create something meaningful.
          </h2>
          <p className="text-body mt-3 text-ink-muted">What are you looking to create?</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {OPTIONS.map((option) => (
            <Link
              key={option.id}
              to={option.href}
              onClick={onClose}
              className="group flex flex-col border border-line bg-surface p-6 text-left transition-colors duration-200 ease-editorial hover:border-accent hover:bg-background"
            >
              <span className="text-eyebrow text-accent">{option.label}</span>
              <p className="text-body mt-3 flex-1 text-ink-muted">{option.description}</p>
              <span className="text-button mt-6 inline-flex items-center gap-2 text-ink transition-colors duration-200 ease-editorial group-hover:text-moss">
                {option.cta}
                <span aria-hidden="true" className="transition-transform duration-200 ease-editorial group-hover:translate-x-1">
                  &rarr;
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
