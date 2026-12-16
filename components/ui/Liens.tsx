import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { PROFIL } from "@/data/profil";

export default function Liens() {
  return (
    <ul className="liens">
      <li>
        <a href={PROFIL.github}>
          <FiGithub aria-hidden="true" /> GitHub
        </a>
      </li>
      <li>
        <a href={PROFIL.linkedin}>
          <FiLinkedin aria-hidden="true" /> LinkedIn
        </a>
      </li>
      <li>
        <a href={`mailto:${PROFIL.email}`}>
          <FiMail aria-hidden="true" /> E-mail
        </a>
      </li>
    </ul>
  );
}
