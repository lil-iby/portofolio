import { FiFileText } from "react-icons/fi";
import Section from "@/components/ui/Section";
import { FORMATIONS } from "@/data/parcours";

export default function Education() {
  return (
    <Section id="formation" repere="Formation" titre="Ce que j'ai étudié">
      <ol className="formations">
        {FORMATIONS.map((f) => (
          <li key={f.titre}>
            <p className="periode">{f.periode}</p>
            <div>
              <h3>{f.titre}</h3>
              <p>{f.ecole}</p>
              {f.detail && <p className="detail">{f.detail}</p>}
              {f.lien && (
                <a className="lire" href={f.lien.href}>
                  <FiFileText aria-hidden="true" /> {f.lien.libelle}
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
