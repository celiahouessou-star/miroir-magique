import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import MirrorScreen from "./MirrorScreen.jsx";
import { profils } from "../data/content.js";
import { useTilt } from "../hooks.js";

// Enchaînement des états pour chaque scénario : [état, durée en ms]
const TIMELINES = {
  justine: [["veille", 900], ["accueil", 1400], ["detection", 1500], ["reconnu", 900], ["profil", 0]],
  jeanne: [["veille", 900], ["accueil", 1400], ["detection", 1500], ["reconnu", 900], ["profil", 0]],
  invite: [["veille", 900], ["accueil", 1400], ["detection", 1800], ["invite", 0]],
  partage: [["veille", 700], ["accueil", 1000], ["detection", 1100], ["reconnu", 700], ["profil", 2600], ["partage", 0]],
};

const SCENARIOS = [
  { id: "justine", label: "Justine" },
  { id: "jeanne", label: "Jeanne" },
  { id: "partage", label: "Quelqu'un arrive" },
  { id: "invite", label: "Invité" },
];

const DELAI = 8;

const LEGENDES = {
  veille: () => "Veille : l'écran reste noir tant que personne n'est là.",
  accueil: () => "Présence détectée : l'heure et la météo apparaissent.",
  detection: () => "Un visage est détecté : quatre coins bleus.",
  reconnu: () => "Visage reconnu : les coins deviennent verts.",
  profil: (p) => `Bonjour ${p} : ses informations du jour, rien qu'à elle.`,
  invite: () => "Personne non reconnue : mode invité, aucune donnée personnelle.",
  partage: () => "Une autre personne arrive : les cartes sont masquées.",
  masque: () => "Informations masquées : l'heure et la météo restent seules.",
};

export default function MirrorDemo({ scenario, onScenario }) {
  const [etat, setEtat] = useState("veille");
  const [restant, setRestant] = useState(DELAI);
  const [tour, setTour] = useState(0);
  const timers = useRef([]);
  const tilt = useTilt(6);
  const profil = scenario === "jeanne" ? profils.jeanne : profils.justine;

  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    let t = 0;
    TIMELINES[scenario].forEach(([e, d]) => {
      timers.current.push(setTimeout(() => setEtat(e), t));
      t += d;
    });
    return () => timers.current.forEach(clearTimeout);
  }, [scenario, tour]);

  useEffect(() => {
    if (etat !== "partage") return;
    setRestant(DELAI);
    const iv = setInterval(() => {
      setRestant((r) => {
        if (r <= 1) {
          clearInterval(iv);
          setEtat("masque");
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [etat]);

  return (
    <figure className="demo" aria-label="Démonstration interactive du Miroir magique">
      <div className="demo__stage" ref={tilt}>
        <div className="demo__halo" aria-hidden="true" />
        <MirrorScreen
          etat={etat}
          profil={profil}
          restant={restant}
          delai={DELAI}
          onGarder={() => setEtat("profil")}
          onMasquer={() => setEtat("masque")}
        />
      </div>

      <figcaption className="demo__caption" aria-live="polite">
        {LEGENDES[etat](profil.prenom)}
      </figcaption>

      <div className="demo__controls" role="group" aria-label="Choisir une situation">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            className={`chip ${scenario === s.id ? "is-active" : ""}`}
            aria-pressed={scenario === s.id}
            onClick={() => (scenario === s.id ? setTour((t) => t + 1) : onScenario(s.id))}
          >
            {s.label}
          </button>
        ))}
        <button className="chip chip--icon" onClick={() => setTour((t) => t + 1)} aria-label="Rejouer la démonstration">
          <Icon name="replay" size={18} />
        </button>
      </div>
    </figure>
  );
}
