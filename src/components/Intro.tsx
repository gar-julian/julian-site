import { flipPhotos, profile, socialLinks } from "@/data/site";
import { FlipPhoto } from "./FlipPhoto";
import styles from "./Intro.module.css";

export function Intro() {
  return (
    <header className={styles.intro}>
      <FlipPhoto front={profile.photo} backs={flipPhotos} />
      <h1 className={styles.text}>{profile.intro}</h1>
      <ul className={styles.socials}>
        {socialLinks.map((link) => (
          <li key={link.platform}>
            <a href={link.href} aria-label={link.platform} target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element -- static SVG icon */}
              <img src={link.icon} alt="" width={48} height={48} />
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <a href="mailto:julianangelo_garcia@berkeley.edu" className={styles.button}>Email</a>
        <a href="resume.pdf" className={styles.button}>Resume</a>
        <a className={styles.button}>Notes</a>
        <a className={styles.button}>Library</a>
      </div>
    </header>
  );
}
