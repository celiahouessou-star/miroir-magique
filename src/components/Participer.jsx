import { useState } from "react";
import Icon from "./Icon.jsx";
import { SectionTitle, Reveal } from "./Sections.jsx";
import { participer, site } from "../data/content.js";

function Inscription() {
  const [statut, setStatut] = useState({ type: "idle", msg: "" });

  async function envoyer(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form));

    if (site.formEndpoint) {
      setStatut({ type: "wait", msg: "Envoi en cours…" });
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error();
        form.reset();
        setStatut({ type: "ok", msg: "Merci ! Nous vous recontacterons pour organiser les tests." });
      } catch {
        setStatut({ type: "error", msg: "L'envoi n'a pas abouti. Réessayez dans quelques minutes." });
      }
      return;
    }

    if (!site.contactEmail) {
      setStatut({ type: "error", msg: "Les inscriptions ouvriront bientôt : l'adresse de contact n'est pas encore configurée." });
      return;
    }
    const corps = `Prénom : ${data.prenom}\nCourriel : ${data.email}\nJe suis majeur(e) et j'accepte d'être recontacté(e) pour les tests du Miroir magique.`;
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent("Inscription aux tests du Miroir magique")}&body=${encodeURIComponent(corps)}`;
    setStatut({ type: "ok", msg: "Votre messagerie s'ouvre avec un courriel prêt à envoyer." });
  }

  return (
    <form className="card glasscard form" onSubmit={envoyer} noValidate>
      <h3>Je m'inscris aux tests</h3>
      <p className="muted">Nous vous recontactons pour fixer un moment.</p>
      <label>
        Prénom
        <input name="prenom" autoComplete="given-name" required />
      </label>
      <label>
        Courriel
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="check">
        <input type="checkbox" name="majeur" value="oui" required />
        <span>J'ai 18 ans ou plus.</span>
      </label>
      <label className="check">
        <input type="checkbox" name="consentement" value="oui" required />
        <span>
          J'accepte d'être recontacté(e) pour participer aux tests. Mes coordonnées ne servent qu'à cela et sont
          supprimées à la fin du projet.
        </span>
      </label>
      <button className="btn btn--primary" type="submit" disabled={statut.type === "wait"}>
        Je m'inscris
      </button>
      <p className={`form__status form__status--${statut.type}`} role="status" aria-live="polite">
        {statut.msg}
      </p>
    </form>
  );
}

export default function Participer() {
  return (
    <section className="section event section--glow" aria-labelledby="participer">
      <div className="container">
        <SectionTitle num="06" surtitre="Participer aux tests" id="participer">
          Devenez testeur
        </SectionTitle>
        <div className="event__grid">
          <Reveal>
            <p className="lead">{participer.intro}</p>
            <ul className="checks">
              {participer.points.map((p) => (
                <li key={p}><Icon name="shield" size={24} /> <span>{p}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150}><Inscription /></Reveal>
        </div>
      </div>
    </section>
  );
}
