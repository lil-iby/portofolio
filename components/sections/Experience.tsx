import Section from "@/components/ui/Section";
import { EXPERIENCES } from "@/data/parcours";

export default function Experience() {
  return (
    <Section id="parcours" repere="Expérience" titre="Là où j'ai travaillé">
      <ol className="chronologie">
        {EXPERIENCES.map((e) => (
          <li key={e.entreprise} className={e.principale ? "principale" : undefined}>
            <p className="periode">{e.periode}</p>
            <h3>{e.entreprise}</h3>
            <p className="poste">
              {e.poste}
              {e.lieu && `, ${e.lieu}`}
            </p>
            <ul>
              {e.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
