import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          DEEPAK — JAVA BACKEND DEVELOPER
        </div>
        <div className={styles.center}>
          © {currentYear}
        </div>
        <div className={styles.right}>
          BUILT WITH OBSESSION, NOT TEMPLATES
        </div>
      </div>
    </footer>
  );
};

export default Footer;
