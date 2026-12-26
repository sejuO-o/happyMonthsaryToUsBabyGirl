import { motion } from "framer-motion";
import { loveNote, coupleInfo } from "../data/content";
import SectionHeader from "./SectionHeader";
import styles from "./LoveNote.module.css";

export default function LoveNote() {
  return (
    <section className={styles.section}>
      <SectionHeader
        title="My Heartfelt Message for You, Maye"
        sub="from my heart to yours"
      />

      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
      >
        <span className={styles.openQuote} aria-hidden="true">"</span>
        {loveNote.split("\n").map((line, i) =>
          line.trim() === ""
            ? <br key={i} />
            : <p key={i} className={styles.line}>{line}</p>
        )}
        <p className={styles.sig}>— yours truly, {coupleInfo.yourName} 🤍</p>
      </motion.div>
    </section>
  );
}
