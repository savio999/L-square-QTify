import styles from "./Hero.module.css";
import headphones from "../../assets/hero-headphones.png";

function Hero() {
  return (
    <div className={styles.hero}>
      <div>
        <h1 className={styles.heroText}>100 Thousand Songs, ad-free</h1>
        <h1 className={styles.heroText}>Over thousands podcast episodes</h1>
      </div>
      <div>
        <img
          src={headphones}
          alt="headphones"
          className={styles.heroImg}
        />
      </div>
    </div>
  );
}

export default Hero;
