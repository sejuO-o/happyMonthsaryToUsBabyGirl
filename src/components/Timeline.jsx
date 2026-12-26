import { motion } from "framer-motion";
import { timeline } from "../data/content";
import SectionHeader from "./SectionHeader";
import styles from "./Timeline.module.css";

export default function Timeline() {
  return (
    <section className={styles.section}>
      <SectionHeader
        title="Our Story So Far"
        sub="mga bagay na ginawa natin na di ko malilimutan"
      />

      <div className={styles.track}>
        <div className={styles.spine} aria-hidden="true" />

        {timeline.map((item, i) => {
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={i}
              className={`${styles.row} ${isLeft ? styles.rowLeft : styles.rowRight}`}
              initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
            >
              {/* absolute dot on the spine */}
              <div className={styles.dot} aria-hidden="true" />

              {/* card floats to its side via CSS */}
              <div className={styles.card}>
                <p className={styles.month}>{item.emoji} {item.month}</p>
                <p className={styles.memory}>{item.memory}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
