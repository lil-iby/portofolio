"use client";

import { useEffect, useState } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { NAVIGATION, PROFIL } from "@/data/profil";

export default function Header() {
  const [ouvert, setOuvert] = useState(false);
  const [active, setActive] = useState("");

  // Souligne dans le menu la section qui occupe le haut de l'écran.
  useEffect(() => {
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    document.querySelectorAll("main > [id]").forEach((s) => observateur.observe(s));
    return () => observateur.disconnect();
  }, []);

  useEffect(() => {
    if (!ouvert) return;
    const fermer = (e: KeyboardEvent) => e.key === "Escape" && setOuvert(false);
    window.addEventListener("keydown", fermer);
    return () => window.removeEventListener("keydown", fermer);
  }, [ouvert]);

  return (
    <header className="entete">
      <div className="conteneur entete-ligne">
        <a className="marque" href="#accueil" onClick={() => setOuvert(false)}>
          <span aria-hidden="true">IN</span>
          {PROFIL.nom}
        </a>
        <button
          type="button"
          className="menu-bouton"
          aria-expanded={ouvert}
          aria-controls="menu"
          onClick={() => setOuvert((v) => !v)}
        >
          {ouvert ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          Menu
        </button>
        <nav id="menu" className="menu" data-ouvert={ouvert} aria-label="Navigation principale">
          {NAVIGATION.map((lien) => (
            <a
              key={lien.id}
              href={`#${lien.id}`}
              aria-current={active === lien.id ? "true" : undefined}
              onClick={() => setOuvert(false)}
            >
              {lien.libelle}
            </a>
          ))}
          <a className="bouton compact" href={PROFIL.cv} download>
            <FiDownload aria-hidden="true" /> CV
          </a>
        </nav>
      </div>
    </header>
  );
}
