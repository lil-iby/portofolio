import type { ReactNode } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import ArchitectureDemo from "@/components/demos/ArchitectureDemo";
import Flux from "@/components/demos/Flux";
import ShortUrlDemo from "@/components/demos/ShortUrlDemo";
import { AUTRES_PROJETS, PROJETS, type Projet } from "@/data/projets";

const VISUELS: Record<Projet["id"], ReactNode> = {
  authentification: <ArchitectureDemo />,
  "post-traitement": (
    <>
      <Flux
        etapes={[
          { texte: "Données" },
          { texte: "Traitement", accent: true },
          { texte: "Restitution" },
        ]}
      />
      <p className="note">Schéma volontairement général.</p>
    </>
  ),
  "small-url": <ShortUrlDemo />,
  balise: (
    <Flux
      etapes={[
        { texte: "API trafic de Bordeaux Métropole" },
        { texte: "Carte ESP32", accent: true },
        { texte: "Servomoteur et buzzer" },
      ]}
    />
  ),
};

const RUBRIQUES = [
  ["contexte", "Contexte"],
  ["probleme", "Problème"],
  ["choix", "Choix techniques"],
  ["contribution", "Ma part"],
] as const;

export default function Projects() {
  return (
    <section className="section" id="projets" aria-labelledby="projets-titre">
      <div className="conteneur">
        <div className="section-tete large">
          <p className="repere">Projets choisis</p>
          <h2 id="projets-titre">Des problèmes, des choix, ce que j&apos;ai fait</h2>
        </div>

        {PROJETS.map((p) => (
          <article className="etude" key={p.id}>
            <header>
              <p className="cadre">{p.cadre}</p>
              <h3>{p.titre}</h3>
            </header>
            <dl>
              {RUBRIQUES.map(([cle, libelle]) => (
                <div key={cle}>
                  <dt>{libelle}</dt>
                  <dd>{p[cle]}</dd>
                </div>
              ))}
            </dl>
            <div className="etude-cote">
              <div className="fenetre">{VISUELS[p.id]}</div>
              <ul className="technos" aria-label="Technologies">
                {p.technos.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {p.code && (
                <a className="lire" href={p.code}>
                  Lire le code <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}

        <ul className="autres">
          {AUTRES_PROJETS.map((p) => (
            <li key={p.nom}>
              <a href={p.lien}>
                <b>{p.nom}</b>
                <span>{p.texte}</span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
