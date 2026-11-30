import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";

function useHorloge() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(t);
  }, []);
  return now;
}

/**
 * Écran du miroir, piloté de l'extérieur par `etat` :
 * veille · accueil · detection · reconnu · profil · invite · partage · masque
 */
export default function MirrorScreen({ etat, profil, restant = 8, delai = 8, onGarder, onMasquer, interactive = true, heureFixe }) {
  const now = useHorloge();
  const actif = etat !== "veille";
  const coins = etat === "detection" ? "bleu" : etat === "reconnu" ? "vert" : null;
  const heure = heureFixe ?? now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className={`mirror ${profil.grand && etat === "profil" ? "mirror--grand" : ""} ${actif ? "is-awake" : ""}`}>
      <div className="mirror__glass" aria-hidden="true" />

      <div className={`mirror__top fade ${actif ? "is-on" : ""}`}>
        <div>
          <div className="mirror__time">{heure}</div>
          <div className="mirror__date">{date}</div>
        </div>
        <div className="mirror__weather">
          <Icon name="cloud" size={28} />
          <span className="mirror__temp">18°</span>
          <span className="mirror__date">Nuageux</span>
        </div>
      </div>

      <div className="mirror__center" aria-hidden="true">
        <svg className={`silhouette fade ${actif ? "is-on" : ""}`} viewBox="0 0 120 150">
          <ellipse cx="60" cy="58" rx="30" ry="38" />
          <path d="M8 150c6-32 28-48 52-48s46 16 52 48" />
        </svg>
        <div className={`corners ${coins ? `corners--${coins} is-on` : ""}`}>
          <span /><span /><span /><span />
        </div>
        {etat === "detection" && <div className="mirror__scan" />}
      </div>

      <div className="mirror__bottom" aria-hidden="true">
        <div className={`fade ${etat === "profil" ? "is-on" : ""}`}>
          <p className="mirror__hello">Bonjour {profil.prenom}</p>
          <ul className="mirror__cards">
            {profil.cartes.map((c, i) => (
              <li key={c.texte} className={`mcard mcard--${c.couleur}`} style={{ "--i": i }}>
                <Icon name={c.icone} size={profil.grand ? 26 : 20} />
                <span>{c.texte}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={`mirror__layer fade ${etat === "invite" ? "is-on" : ""}`}>
          <p className="mirror__notice"><Icon name="user" size={22} /> Mode invité. Aucune donnée personnelle affichée.</p>
        </div>
        <div className={`mirror__layer fade ${etat === "masque" ? "is-on" : ""}`}>
          <p className="mirror__notice"><Icon name="lock" size={22} /> Informations masquées</p>
        </div>
      </div>

      {etat === "partage" && (
        <div className="share" role={interactive ? "dialog" : undefined} aria-label="Une autre personne est présente">
          <p className="share__q">Une autre personne est présente. Garder vos informations affichées ?</p>
          <div className="share__actions">
            <button className="btn btn--primary" onClick={onMasquer} tabIndex={interactive ? 0 : -1}>Masquer</button>
            <button className="btn btn--ghost" onClick={onGarder} tabIndex={interactive ? 0 : -1}>Garder</button>
          </div>
          <div className="share__bar" aria-hidden="true">
            <span style={{ width: `${(restant / delai) * 100}%` }} />
          </div>
          <p className="share__timer">Masquage automatique dans {restant} s</p>
        </div>
      )}
    </div>
  );
}
