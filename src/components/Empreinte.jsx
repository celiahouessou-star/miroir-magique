import { useMemo } from "react";
import { useReveal } from "../hooks.js";

/** Visualise ce que le miroir garde d'un visage : 128 nombres, pas une photo. */
export default function Empreinte() {
  const [ref, visible] = useReveal({ threshold: 0.3 });
  const valeurs = useMemo(() => {
    let s = 7;
    return Array.from({ length: 128 }, () => {
      s = (s * 9301 + 49297) % 233280;
      return ((s / 233280) * 2 - 1).toFixed(2);
    });
  }, []);

  return (
    <div ref={ref} className={`empreinte ${visible ? "is-visible" : ""}`}>
      <div className="empreinte__face" aria-hidden="true">
        <svg viewBox="0 0 120 150">
          <ellipse cx="60" cy="58" rx="30" ry="38" />
          <path d="M8 150c6-32 28-48 52-48s46 16 52 48" />
        </svg>
        <span className="empreinte__scan" />
        <span className="empreinte__label">Image analysée… puis effacée</span>
      </div>
      <div className="empreinte__arrow" aria-hidden="true">→</div>
      <div className="empreinte__data">
        <ol className="empreinte__grid" aria-label="Exemple d'empreinte : 128 nombres">
          {valeurs.map((v, i) => (
            <li key={i} style={{ "--i": i }}>{v}</li>
          ))}
        </ol>
        <p className="empreinte__caption">
          <strong>128 nombres, chiffrés.</strong> C'est tout ce que le miroir garde d'un visage. Impossible d'en
          reconstituer une photo.
        </p>
      </div>
    </div>
  );
}
