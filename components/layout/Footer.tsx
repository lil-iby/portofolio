import { PROFIL } from "@/data/profil";

export default function Footer() {
  return (
    <footer className="pied">
      <div className="conteneur">
        <span>{PROFIL.nom}</span>
        <span>{PROFIL.ville}</span>
        <a href="#accueil">Revenir en haut</a>
      </div>
    </footer>
  );
}
