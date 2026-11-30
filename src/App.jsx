import { useState } from "react";
import Header from "./components/Header.jsx";
import Story from "./components/Story.jsx";
import Participer from "./components/Participer.jsx";
import { Hero, Marquee, Situations, ViePrivee, Projet, Equipe, Presse, Footer } from "./components/Sections.jsx";

export default function App() {
  // Le scénario de la démonstration est partagé avec la section « Situations »
  const [scenario, setScenario] = useState("justine");

  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu">
        <Hero scenario={scenario} onScenario={setScenario} />
        <Story />
        <Situations onScenario={setScenario} />
        <ViePrivee />
        <Projet />
        <Equipe />
        <Participer />
        <Presse />
      </main>
      <Footer />
    </>
  );
}
