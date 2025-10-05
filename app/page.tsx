import Link from "next/link";
import styles from "./styles/home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Homepage</h1>
      <p className={styles.text}>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nam aut
        tempore porro explicabo in molestiae itaque quo animi, tempora aperiam,
        accusamus eligendi fuga ratione nesciunt tenetur, debitis nulla fugit
        accusantium!
      </p>
      <Link href="/dashboard">
        <div className={styles.btn}>Dashboard</div>
      </Link>
    </div>
  );
}
