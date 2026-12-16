import { FiDownload, FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import CopyEmail from "@/components/ui/CopyEmail";
import { PROFIL } from "@/data/profil";

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-titre">
      <div className="conteneur">
        <p className="repere">Contact</p>
        <h2 id="contact-titre">Parlons de ce que vous construisez.</h2>
        <p className="intro">
          Un poste en alternance, une question sur un projet ou un conseil, je lis tout et
          je réponds.
        </p>
        <div className="actions">
          <a className="bouton plein" href={`mailto:${PROFIL.email}`}>
            <FiMail aria-hidden="true" /> M&apos;écrire
          </a>
          <CopyEmail adresse={PROFIL.email} />
        </div>
        <ul className="coordonnees">
          <li>
            <a href={PROFIL.linkedin}>
              <FiLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={PROFIL.github}>
              <FiGithub aria-hidden="true" /> GitHub
            </a>
          </li>
          <li>
            <a href={PROFIL.cv} download>
              <FiDownload aria-hidden="true" /> CV en PDF
            </a>
          </li>
          <li>
            <a href={`tel:${PROFIL.telephone.lien}`}>
              <FiPhone aria-hidden="true" /> {PROFIL.telephone.affiche}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
