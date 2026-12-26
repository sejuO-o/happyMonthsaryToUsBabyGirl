import { motion } from "framer-motion";
import { closingQuote } from "../data/content";
import styles from "./ClosingQuote.module.css";

export default function ClosingQuote() {
  return (
    <section className={styles.section}>
      <motion.div
        className={styles.wrap}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <p className={styles.quote}>
          <span className={styles.mark} aria-hidden="true">"</span>
          {closingQuote}
          <span className={styles.mark} aria-hidden="true">"</span>
        </p>

        <div className={styles.hearts} aria-hidden="true">
          <span>🤍</span>
          <span>🌸</span>
          <span>🤍</span>
        </div>
      </motion.div>
    </section>
  );
}
