import styles from "../page.module.css";

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.title}>About Us</div>
        <p className={styles.text}>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nam aut
          tempore porro explicabo in molestiae itaque quo animi, tempora
          aperiam, accusamus eligendi fuga ratione nesciunt tenetur, debitis
          nulla fugit accusantium!
        </p>
      </main>
    </div>
  );
}
