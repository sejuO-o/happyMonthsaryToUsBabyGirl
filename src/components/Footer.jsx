import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { coupleInfo } from "../data/content";
import styles from "./Footer.module.css";

function useDiff(start) {
  const now    = new Date();
  const diff   = now - start;
  const days   = Math.floor(diff / 1000 / 60 / 60 / 24);
  let months   = (now.getFullYear() - start.getFullYear()) * 12;
  months      += now.getMonth() - start.getMonth();
  if (now.getDate() < start.getDate()) months--;
  return { months: Math.max(0, months), days };
}

export default function Footer() {
  const { months, days } = useDiff(coupleInfo.startDate);
  const [popped, setPopped] = useState(false);

  const formatted = coupleInfo.startDate.toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric",
  });

  function handlePop() {
    setPopped(true);
    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.9 },
      colors: ["#7B4F2E", "#C49A72", "#EDE0D0", "#ffffff", "#F5EFE6"],
    });
    setTimeout(() => setPopped(false), 3000);
  }

  return (
    <footer className={styles.footer}>
      {/* animated divider */}
      <div className={styles.dividerRow} aria-hidden="true">
        {["🤍","🌸","🤍","🌸","🤍"].map((h, i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.3 }}
            className={styles.divHeart}
          >{h}</motion.span>
        ))}
      </div>

      <motion.p
        className={styles.since}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Since {formatted}
      </motion.p>

      {/* big stat */}
      <motion.div
        className={styles.stat}
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <span className={styles.statNum}>{months}</span>
        <span className={styles.statLabel}>months &amp; counting</span>
        <span className={styles.statSub}>{days.toLocaleString()} days of us</span>
      </motion.div>

      {/* interactive heart button */}
      <motion.button
        className={styles.heartBtn}
        onClick={handlePop}
        whileTap={{ scale: 0.88 }}
        whileHover={{ scale: 1.08 }}
        aria-label="Send love"
      >
        <AnimatePresence mode="wait">
          {popped ? (
            <motion.span
              key="popped"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.3 }}
            >
              💖 iloveyou!
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.3 }}
            >
              tap me 🤍
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <p className={styles.credit}>made with love by {coupleInfo.yourName}</p>
    </footer>
  );
}
