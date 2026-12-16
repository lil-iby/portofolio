import { Fragment } from "react";

export type Etape = { texte: string; accent?: boolean };

export default function Flux({ etapes }: { etapes: Etape[] }) {
  return (
    <ol className="flux">
      {etapes.map((etape, i) => (
        <Fragment key={etape.texte}>
          {i > 0 && (
            <li className="fleche" aria-hidden="true">
              &darr;
            </li>
          )}
          <li className={etape.accent ? "noeud accent" : "noeud"}>{etape.texte}</li>
        </Fragment>
      ))}
    </ol>
  );
}
