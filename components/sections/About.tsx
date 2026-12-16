import Image from "next/image";
import Section from "@/components/ui/Section";

export default function About() {
  return (
    <Section id="a-propos" repere="À propos" titre="Suivre un système de l'écran jusqu'au serveur">
      <div className="portrait-texte">
        <div className="texte">
          <p>
            J&apos;ai commencé l&apos;informatique à l&apos;IUT de Ngaoundéré, au Cameroun.
            Chez Sygalin, j&apos;ai appris le métier sur de vraies applications, d&apos;abord
            en stage puis en CDI. C&apos;est là que j&apos;ai compris ce qui me plaît,
            suivre une fonctionnalité de bout en bout, de ce que voit l&apos;utilisateur
            jusqu&apos;à ce qui la fait tourner.
          </p>
          <p>
            Je vis aujourd&apos;hui à Bordeaux. Après une année au CESI et un stage chez
            SAÏNA, je cherche une alternance de trois ans pour devenir ingénieur. Le
            développement reste mon centre, mais je m&apos;intéresse autant aux conteneurs,
            à l&apos;automatisation, au réseau et à l&apos;administration système.
          </p>
          <p>
            L&apos;IA fait partie de mes outils. Elle m&apos;aide à avancer et à comprendre
            plus vite, et je reste responsable de ce que je livre.
          </p>
          <p className="aparte">
            Français, langue maternelle. Anglais B1, TOEIC en préparation. Permis B. En
            dehors de l&apos;écran, basket au poste de meneur et football.
          </p>
        </div>
        <Image
          className="portrait"
          src="/pp.jpeg"
          alt="Ibrahim Ngou Pare assis dans une salle de travail"
          width={607}
          height={1080}
          sizes="(max-width: 700px) 70vw, 280px"
        />
      </div>
    </Section>
  );
}
