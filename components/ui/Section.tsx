import type { ReactNode } from "react";

type Props = {
  id: string;
  repere: string;
  titre: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
};

// Mise en page asymétrique : le titre à gauche, le contenu à droite.
export default function Section({ id, repere, titre, intro, children }: Props) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-titre`}>
      <div className="conteneur section-grille">
        <div className="section-tete">
          <p className="repere">{repere}</p>
          <h2 id={`${id}-titre`}>{titre}</h2>
          {intro && <p className="intro">{intro}</p>}
        </div>
        <div className="section-corps">{children}</div>
      </div>
    </section>
  );
}
