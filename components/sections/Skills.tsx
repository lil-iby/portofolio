import Section from "@/components/ui/Section";
import { COMPETENCES } from "@/data/competences";

export default function Skills() {
  return (
    <Section
      id="competences"
      repere="Compétences"
      titre="Ce que j'ai déjà manipulé"
      intro="Classé par couche. Certaines me servent depuis des années, d'autres depuis une formation ou un projet, et j'en parle volontiers en détail."
    >
      <dl className="couches">
        {COMPETENCES.map((c) => (
          <div key={c.domaine}>
            <dt>
              <h3>{c.domaine}</h3>
              <p>{c.usage}</p>
            </dt>
            <dd>
              <ul>
                {c.outils.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
