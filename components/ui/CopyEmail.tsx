"use client";

import { useState } from "react";
import { FiCopy } from "react-icons/fi";

export default function CopyEmail({ adresse }: { adresse: string }) {
  const [libelle, setLibelle] = useState("Copier l'adresse");

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(adresse);
      setLibelle("Adresse copiée");
    } catch {
      setLibelle(adresse);
    }
  };

  return (
    <button className="bouton" type="button" onClick={copier}>
      <FiCopy aria-hidden="true" /> <span aria-live="polite">{libelle}</span>
    </button>
  );
}
