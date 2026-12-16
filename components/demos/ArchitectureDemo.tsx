"use client";

import { useState } from "react";
import Flux, { type Etape } from "./Flux";

const VUES: Record<"avant" | "apres", { nom: string; etapes: Etape[] }> = {
  avant: {
    nom: "Avant",
    etapes: [
      { texte: "Navigateur" },
      { texte: "Pages PHP qui mélangent écrans et traitement" },
    ],
  },
  apres: {
    nom: "Après",
    etapes: [
      { texte: "Interfaces Vue.js 3", accent: true },
      { texte: "API", accent: true },
      { texte: "Serveur" },
    ],
  },
};

export default function ArchitectureDemo() {
  const [vue, setVue] = useState<keyof typeof VUES>("apres");

  return (
    <>
      <div className="ligne" role="group" aria-label="Comparer l'architecture">
        {(Object.keys(VUES) as (keyof typeof VUES)[]).map((cle) => (
          <button
            key={cle}
            className="petit"
            type="button"
            aria-pressed={vue === cle}
            onClick={() => setVue(cle)}
          >
            {VUES[cle].nom}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Flux etapes={VUES[vue].etapes} />
      </div>
      <p className="note">Schéma simplifié du principe de la refonte.</p>
    </>
  );
}
