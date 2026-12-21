import { Intro } from "@/components/Intro";
import { UnderConstruction } from "@/components/UnderConstruction";
import { JumpNav } from "@/components/JumpNav";
import { Portfolio } from "@/components/Portfolio";
import { Footer } from "@/components/Footer";
import { sections } from "@/data/site";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main} id="top">
      <Intro />
      <UnderConstruction />
      <JumpNav sections={sections} />
      <Portfolio sections={sections} />
      <Footer />
    </main>
  );
}
