"use client";

import { useState } from "react";

const EXEMPLE =
  "https://www.exemple.fr/offres/alternance/developpeur-bordeaux?ref=portfolio";

// Démonstration locale : aucune requête, le code est calculé dans le navigateur.
function raccourcir(adresse: string) {
  if (!adresse) return "Collez d'abord une adresse.";
  let h = 0;
  for (const c of adresse) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const courte = `exemple.court/${h.toString(36).slice(0, 6)}`;
  return `${courte} (${adresse.length} caractères ramenés à ${courte.length})`;
}

export default function ShortUrlDemo() {
  const [adresse, setAdresse] = useState(EXEMPLE);
  const [resultat, setResultat] = useState("");

  return (
    <>
      <form
        className="ligne"
        onSubmit={(e) => {
          e.preventDefault();
          setResultat(raccourcir(adresse.trim()));
        }}
      >
        <input
          aria-label="Adresse à raccourcir"
          value={adresse}
          onChange={(e) => setAdresse(e.target.value)}
        />
        <button className="petit fort" type="submit">
          Raccourcir
        </button>
      </form>
      <p className="sortie" aria-live="polite">
        {resultat}
      </p>
      <p className="note">Démonstration jouée dans votre navigateur, rien n&apos;est envoyé.</p>
    </>
  );
}
