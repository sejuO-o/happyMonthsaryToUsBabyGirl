import { motion } from "framer-motion";
import { reasons } from "../data/content";
import SectionHeader from "./SectionHeader";
import styles from "./ReasonsGrid.module.css";

export default function ReasonsGrid() {
  return (
    <section className={styles.section}>
      <SectionHeader
        title="Reasons I Love You"
        sub="just a few of many"
      />

      <div className={styles.grid}>
        {reasons.map((reason, i) => (
          <motion.div
            key={i}
            className={styles.card}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
          >
            <span className={styles.num}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className={styles.text}>{reason}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
