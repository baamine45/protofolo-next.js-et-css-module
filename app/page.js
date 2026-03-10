
import styles from "./page.module.css"
import Tag from "./components/Tag/Tag"
import Footer from "./components/Footer/Footer";
import Navigation from "./components/Navigation/Navigation";

const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Tailwind CSS",
]
export default function Home() {
  return (
    // il contient les sections de notre page d'accueil, comme une section hero, une section projets, une section à propos et une section contact
    <div className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.herotitle}>
          Bonjour, je suis <span className={styles.highlight}>Mouhaamdoul Amine BA
          </span>
        </h1>
        <p className={styles.heroSubtile}>
          Développeur web  Full-Stack
        </p>
        <p className={styles.heroDescription}>
          Je crée des applications web modernes, performantes et accessibles
          avec React, Next.js et Node.js.
        </p>

        <div className={styles.heroButtons}>
          <a href="#projects" className={`${styles.btn} ${styles.btnPrimary}`}>
            Voir mes projets
          </a>
          <a href="#contact" className={`${styles.btn} ${styles.btnSecondary}`}>
            Me contacter
          </a>
        </div>
        <div className={styles.tagsContainer}>
          {technologies.map((tech, index) => (
            <Tag key={index}>{tech}</Tag>
          ))}
        </div>
      </div>
    </div>
  );
}
