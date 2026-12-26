import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { coupleInfo } from "../data/content";
import CounterBadge from "./CounterBadge";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    setTimeout(() => {
      confetti({
        particleCount: 140,
        spread: 90,
        origin: { y: 0.5 },
        colors: ["#C86D61", "#E6B8A2", "#FAF7F2", "#F2ECE1", "#ffffff"],
      });
    }, 700);
  }, []);

  const formatted = coupleInfo.startDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className={styles.hero}>
      <div className={styles.petals} aria-hidden="true">
        🌸 ✿ 🌸 ✿ 🌸 ✿ 🌸 ✿ 🌸 ✿ 🌸
      </div>

      <motion.div
        className={styles.inner}
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <p className={styles.label}>for you, my love 🤍</p>

        <h1 className={styles.headline}>
          Happy{" "}
          <em className={styles.accentText}>
            {coupleInfo.monthsary}th Monthsary
          </em>
          ,<br />
          {coupleInfo.herName}
        </h1>

        <p className={styles.sub}>Since {formatted}</p>

        <CounterBadge />
      </motion.div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span>scroll down</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
