import Image from "next/image";
import { FiArrowDown, FiDownload } from "react-icons/fi";
import Liens from "@/components/ui/Liens";
import { PROFIL } from "@/data/profil";

export default function Hero() {
  return (
    <section className="hero" id="accueil" aria-labelledby="accueil-titre">
      <div className="conteneur hero-grille">
        <div>
          <p className="signature">
            <Image src="/portrait-rond.jpg" alt="" width={56} height={56} />
            <span>
              {PROFIL.ville}
              <small>{PROFIL.disponibilite}</small>
            </span>
          </p>
          <h1 id="accueil-titre">
            Ibrahim <span>NGOU PARE</span>
          </h1>
          <ul className="metiers" lang="en">
            {PROFIL.metier.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p className="chapo">
            Je conçois et développe des applications, de l&apos;architecture logicielle à
            leur mise en production. J&apos;aime comprendre les systèmes dans leur
            ensemble, résoudre des problèmes concrets et utiliser les bons outils pour
            construire des solutions durables.
          </p>
          <div className="actions">
            <a className="bouton plein" href="#projets">
              Voir mes projets <FiArrowDown aria-hidden="true" />
            </a>
            <a className="bouton" href={PROFIL.cv} download>
              <FiDownload aria-hidden="true" /> Télécharger mon CV
            </a>
          </div>
          <Liens />
        </div>
        <Image
          className="illustration"
          src="/illustrations/workspace.svg"
          alt="Illustration d'un poste de travail : une personne devant son code, un terminal, un schéma d'architecture, un serveur et des couches logicielles reliés entre eux."
          width={612}
          height={608}
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
