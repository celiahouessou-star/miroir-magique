import { useEffect, useRef, useState } from "react";
import MirrorScreen from "./MirrorScreen.jsx";
import { recit, profils } from "../data/content.js";

/** Récit au défilement : l'écran reste fixe et change d'état à chaque étape. */
export default function Story() {
  const [actif, setActif] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActif(Number(e.target.dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const step = recit.etapes[actif];

  return (
    <section className="story" aria-labelledby="principe">
      <div className="container">
        <div className="stitle stitle--center">
          <h2 id="principe">Comment ça marche</h2>
          <p className="stitle__sous">{recit.surtitre}</p>
        </div>

        <div className="story__grid">
          <div className="story__sticky">
            <div className="story__mirror">
              <MirrorScreen etat={step.etat} profil={profils.justine} heureFixe={step.heure} interactive={false} />
            </div>
            <ol className="story__dots" aria-hidden="true">
              {recit.etapes.map((s, i) => (
                <li key={i} className={i === actif ? "is-on" : i < actif ? "is-done" : ""} />
              ))}
            </ol>
          </div>

          <ol className="story__steps">
            {recit.etapes.map((s, i) => (
              <li
                key={i}
                data-i={i}
                ref={(el) => (refs.current[i] = el)}
                className={`story__step ${i === actif ? "is-active" : ""}`}
              >
                <span className="story__time">{s.heure}</span>
                <h3>{s.titre}</h3>
                <p>{s.texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
