import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../lib/scroll";
import { Emblem } from "./Emblem";

/** The opening ceremony: crown, name, tagline, then the curtain lifts. Once per visit. */
export function Intro() {
  const [stage, setStage] = useState<"on" | "lift" | "done">(() => {
    if (typeof window === "undefined") return "done";
    try {
      if (sessionStorage.getItem("oq-intro") || prefersReducedMotion() || navigator.webdriver) return "done";
    } catch {
      /* ignore */
    }
    return "on";
  });

  useEffect(() => {
    if (stage === "done") return;
    try {
      sessionStorage.setItem("oq-intro", "1");
    } catch {
      /* ignore */
    }
    document.documentElement.classList.add("intro-lock");
    const t1 = setTimeout(() => setStage("lift"), 2500);
    const t2 = setTimeout(() => setStage("done"), 3500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (stage === "done") document.documentElement.classList.remove("intro-lock");
  }, [stage]);

  if (stage === "done") return null;
  return (
    <div className={`intro intro--${stage}`} onClick={() => setStage("lift")} role="presentation">
      <div className="intro__inner">
        <Emblem className="intro__emblem" eager />
        <p className="intro__name" aria-label="Office Queen">
          {"OFFICE QUEEN".split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${700 + i * 55}ms` }}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </p>
        <p className="intro__tag">
          <span />Lead like a queen<span />
        </p>
      </div>
    </div>
  );
}
