import { profile } from "@/data/site";
import { BackToTop } from "./BackToTop";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <BackToTop />
      <p className={styles.copyright}>
        😊 ©️ {profile.name} {profile.copyrightYear}
      </p>
    </footer>
  );
}
