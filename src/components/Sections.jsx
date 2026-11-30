import { Fragment } from "react";
import Icon from "./Icon.jsx";
import MirrorDemo from "./MirrorDemo.jsx";
import Empreinte from "./Empreinte.jsx";
import { useReveal, useCountUp, useElementProgress, usePointerLight } from "../hooks.js";
import { hero, site, situations, viePrivee, chiffres, histoire, equipe, presse } from "../data/content.js";

/** Bloc qui apparaît en douceur quand il entre à l'écran. */
export function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  return (
    <Tag className={className || undefined} {...rest}>
      {children}
    </Tag>
  );
}

export function SectionTitle({ num, surtitre, children, id, center }) {
  return (
    <Reveal className={`stitle ${center ? "stitle--center" : ""}`}>
      <h2 id={id}>{children}</h2>
      {surtitre && <p className="stitle__sous">{surtitre}</p>}
    </Reveal>
  );
}

/**
 * Reflet du titre de l'accueil : la dernière ligne réapparaît à l'envers sous le titre
 * et s'efface, comme dans un miroir. Purement décoratif (masqué aux lecteurs d'écran).
 */
export function TitreReflet({ lignes }) {
  return (
    <div className="titre-reflet" aria-hidden="true">
      <p className="titre-reflet__texte">
        {lignes[0]}
        <br />
        {lignes[1]}
      </p>
    </div>
  );
}

/** Titre dont les mots montent un par un. */
function Words({ text, start = 0, className = "" }) {
  return text.split(" ").map((w, i) => (
    <Fragment key={i}>
      <span className="word">
        <span className={className} style={{ "--w": start + i }}>{w}</span>
      </span>{" "}
    </Fragment>
  ));
}

export function Hero({ scenario, onScenario }) {
  const light = usePointerLight();
  const n1 = hero.titre[0].split(" ").length;
  return (
    <section className="hero" id="top" ref={light}>
      <div className="hero__bg" aria-hidden="true">
        <span className="orb orb--1" />
        <span className="orb orb--2" />
        <span className="hero__sweep" />
        <span className="hero__spot" />
      </div>
      <div className="container hero__grid">
        <div className="hero__text">
          <h1>
            <Words text={hero.titre[0]} />
            <br />
            <Words text={hero.titre[1]} start={n1} />
          </h1>
          <TitreReflet lignes={hero.titre} />
          <p className="lead intro" style={{ "--d": "900ms" }}>{hero.texte}</p>
          <div className="hero__cta intro" style={{ "--d": "1100ms" }}>
            <a className="btn btn--primary btn--glow" href="#participer">
              Devenir testeur
            </a>
            <a className="btn btn--glass" href="#principe">Comment ça marche</a>
          </div>
        </div>
        <div className="hero__demo intro" id="demo" style={{ "--d": "500ms" }}>
          <MirrorDemo scenario={scenario} onScenario={onScenario} />
        </div>
      </div>
      <a href="#signature" className="scrollcue" aria-label="Faire défiler vers la suite">
        <span>Défiler</span>
        <i />
      </a>
    </section>
  );
}

export function Marquee() {
  const items = [...site.signature, "Miroir, mon beau miroir"];
  const line = (
    <>
      {items.map((t, i) => (
        <span key={i} className={i % 2 ? "outline" : ""}>
          {t}<em aria-hidden="true">✦</em>
        </span>
      ))}
    </>
  );
  return (
    <div className="marquee" id="signature" aria-label={site.signature.join(" ")}>
      <div className="marquee__track" aria-hidden="true">
        <div>{line}</div>
        <div>{line}</div>
      </div>
    </div>
  );
}

export function Situations({ onScenario }) {
  const voir = (id) => {
    onScenario(id);
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  return (
    <section className="section" aria-labelledby="situations">
      <div className="container">
        <SectionTitle num="02" surtitre="Pour qui ?" id="situations">
          Quatre situations du quotidien
        </SectionTitle>
        <Reveal as="p" className="section__intro">
          Nous avons conçu le miroir à partir de personnages imaginés pour représenter nos futurs utilisateurs.
          Survolez une carte : le miroir la reconnaît.
        </Reveal>
        <div className="grid4">
          {situations.map((s, i) => (
            <Reveal as="article" key={s.id} className="card persona scanbox" delay={i * 110}>
              <span className="scanbox__c" aria-hidden="true"><i /><i /><i /><i /></span>
              <span className="persona__index" aria-hidden="true">0{i + 1}</span>
              <h3>{s.nom}</h3>
              <p>{s.contexte}</p>
              <p className="persona__need">{s.attente}</p>
              <button className="link" onClick={() => voir(s.id)}>
                Voir la démo
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ViePrivee() {
  return (
    <section className="section section--glow" aria-labelledby="vie-privee">
      <div className="container">
        <SectionTitle num="03" surtitre="La vie privée dès la conception" id="vie-privee">
          Ce que le miroir ne garde pas
        </SectionTitle>
        <Reveal as="p" className="section__intro">{viePrivee.intro}</Reveal>
        <Reveal><Empreinte /></Reveal>
        <div className="grid3">
          {viePrivee.colonnes.map((c, i) => (
            <Reveal as="article" key={c.titre} className={`card glasscard privacy ${i === 2 ? "card--accent" : ""}`} delay={i * 120}>
              <span className="privacy__icon"><Icon name={c.icone} size={28} /></span>
              <h3>{c.titre}</h3>
              <p>{c.texte}</p>
            </Reveal>
          ))}
        </div>
        <Reveal as="h3" className="faq__title">Questions fréquentes</Reveal>
        <div className="faq">
          {viePrivee.faq.map((f, i) => (
            <Reveal as="details" key={f.q} delay={(i % 2) * 90}>
              <summary>{f.q}</summary>
              <p>{f.r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ valeur, libelle, actif, delay }) {
  const v = useCountUp(valeur, actif);
  return (
    <li style={{ "--d": `${delay}ms` }}>
      <strong>{v}</strong>
      <span>{libelle}</span>
    </li>
  );
}

export function Projet() {
  const [statsRef, statsOn] = useReveal({ threshold: 0.4 });
  const [lineRef, p] = useElementProgress();
  return (
    <section className="section section--alt" aria-labelledby="projet">
      <div className="container">
        <SectionTitle num="04" surtitre="Le projet" id="projet">
          Un prototype en deux phases
        </SectionTitle>
        <ul ref={statsRef} className={`stats ${statsOn ? "is-visible" : ""}`}>
          {chiffres.map((c, i) => <Stat key={c.libelle} {...c} actif={statsOn} delay={i * 120} />)}
        </ul>
        <div className="project">
          <Reveal>
            <p>
              Le prototype actuel utilise une tablette à la place du miroir. Il sert à valider la reconnaissance et
              l'interface à faible coût. Si les tests sont concluants (au moins 90 % de reconnaissances réussies et
              aucune erreur avec une personne inconnue), l'écran sera placé derrière un miroir sans tain : le reflet et
              l'affichage apparaîtront sur la même surface.
            </p>
            <blockquote className="quote">
              Pourquoi « Miroir magique » ? Pour nous, la magie, c'est d'être reconnu sans rien avoir à toucher.
            </blockquote>
          </Reveal>
          <ol className="timeline" ref={lineRef} style={{ "--p": p }}>
            {histoire.map((h, i) => (
              <Reveal as="li" key={h.titre} delay={i * 100} className={`${h.fait ? "is-done" : ""} ${h.temps_fort ? "is-key" : ""}`}>
                <span className="timeline__date">{h.date}</span>
                <span className="timeline__title">{h.titre}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Equipe() {
  const initiales = (n) => n.split(" ").map((x) => x[0]).join("");
  return (
    <section className="section" aria-labelledby="equipe">
      <div className="container">
        <SectionTitle num="05" surtitre="Qui sommes-nous ?" id="equipe">
          L'équipe
        </SectionTitle>
        <Reveal as="p" className="section__intro">Trois étudiantes du {site.formation}, {site.universite}.</Reveal>
        <div className="grid3">
          {equipe.map((m, i) => (
            <Reveal as="article" key={m.nom} className="card member scanbox" delay={i * 120}>
              <span className="scanbox__c" aria-hidden="true"><i /><i /><i /><i /></span>
              <span className="member__avatar" aria-hidden="true">{initiales(m.nom)}</span>
              <h3>{m.nom}</h3>
              <p className="member__role">{m.role}</p>
              <p>{m.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Presse() {
  const base = import.meta.env.BASE_URL;
  return (
    <section className="section section--alt" aria-labelledby="presse">
      <div className="container">
        <SectionTitle num="07" surtitre="Espace presse" id="presse">
          Parlons-en ensemble
        </SectionTitle>
        <Reveal as="p" className="section__intro">{presse.texte}</Reveal>
        <div className="grid3">
          {presse.documents.map((d, i) => (
            <Reveal key={d.titre} delay={i * 120}>
              <a className="card glasscard doc" href={`${base}${d.fichier}`} download>
                <Icon name="file" size={30} />
                <span className="doc__title">{d.titre}</span>
                <span className="muted">{d.detail}</span>
                <span className="link">Télécharger <Icon name="download" size={16} /></span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={240} className={presse.documents.length ? "" : "doc--wide"}>
            <div className="card card--accent doc">
              <Icon name="mail" size={30} />
              <span className="doc__title">Contact presse</span>
              <span>{site.contactPresse}</span>
              <span>{site.contactEmail || "[courriel à compléter]"}</span>
              <span>{site.telephonePresse}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const reseaux = site.reseaux.filter((r) => r.url);
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__word" aria-hidden="true">Miroir magique</p>
        <div className="footer__inner">
          <div className="brand">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" width="36" height="36" />
            <span>{site.nom}</span>
          </div>
          <p className="footer__sign">{site.signature.join(" ")}</p>
          {reseaux.length > 0 && (
            <ul className="footer__social">
              {reseaux.map((r) => <li key={r.nom}><a href={r.url}>{r.nom}</a></li>)}
            </ul>
          )}
        </div>
        <p className="muted small footer__legal">
          Conçu par Carole Bonou, Célia Houessou et Clarita Semassou, {site.formation}, {site.universite}. Prototype en cours de développement, non commercialisé.
        </p>
      </div>
    </footer>
  );
}
