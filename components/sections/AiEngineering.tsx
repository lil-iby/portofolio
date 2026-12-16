const HUMAIN = [
  "Analyse des besoins",
  "Décisions d'architecture",
  "Validation technique",
  "Choix des solutions",
  "Responsabilité du code",
];

const IA = [
  "Suggestions",
  "Exploration de solutions",
  "Aide à la compréhension",
  "Tâches répétitives accélérées",
  "Aide à la documentation",
];

const USAGES = [
  "Comprendre un code existant",
  "Analyser une erreur",
  "Réusiner",
  "Écrire des tests",
  "Documenter",
  "Automatiser",
  "Prototyper",
];

export default function AiEngineering() {
  return (
    <section className="section bande" id="ia" aria-labelledby="ia-titre">
      <div className="conteneur">
        <div className="section-tete large">
          <p className="repere">Développement assisté par IA</p>
          <h2 id="ia-titre" lang="en">
            Engineering with AI. <em>Thinking independently.</em>
          </h2>
          <p className="intro">
            J&apos;utilise des assistants d&apos;IA comme des outils de développement. Ils
            proposent, je vérifie et je décide.
          </p>
        </div>

        <div className="partage">
          <div className="colonne humaine">
            <h3 lang="en">Human engineering</h3>
            <p>Ce que je ne délègue pas</p>
            <ul>
              {HUMAIN.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="colonne machine">
            <h3 lang="en">AI assistance</h3>
            <p>Là où elle m&apos;aide</p>
            <ul>
              {IA.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="usages">
          <b>En pratique</b>
          {USAGES.map((u) => (
            <span key={u}>{u}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
