import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { photos } from "../data/content";
import SectionHeader from "./SectionHeader";
import styles from "./PolaroidGallery.module.css";

const ROTATIONS = [-3, 2, -1.5, 3, -2.5, 1, -3.5, 2.5];

export default function PolaroidGallery() {
  const [active, setActive] = useState(null);

  const prev = () => setActive(i => (i > 0 ? i - 1 : photos.length - 1));
  const next = () => setActive(i => (i < photos.length - 1 ? i + 1 : 0));

  const handleKey = useCallback((e) => {
    if (e.key === "Escape")     setActive(null);
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft")  prev();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (active !== null) {
      window.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [active, handleKey]);

  return (
    <section className={styles.section}>
      <SectionHeader
        title="Our Gallery"
        sub="my personal favorite pictures of us"
      />

      <div className={styles.grid}>
        {photos.map((photo, i) => (
          <motion.button
            key={i}
            className={styles.polaroid}
            style={{ "--rot": `${ROTATIONS[i % ROTATIONS.length]}deg` }}
            onClick={() => setActive(i)}
            whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            aria-label={`Open photo ${i + 1}`}
          >
            <div className={styles.imgWrap}>
              <img
                src={photo.src}
                alt={`Photo ${i + 1}`}
                className={styles.photo}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "flex";
                }}
              />
              <div className={styles.placeholder}>
                <span>📸</span>
                <small>Add photo {i + 1}</small>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            aria-modal="true"
            role="dialog"
          >
            {/* close */}
            <button
              className={styles.close}
              onClick={(e) => { e.stopPropagation(); setActive(null); }}
              aria-label="Close"
            >✕</button>

            {/* photo card */}
            <motion.div
              className={styles.lightboxCard}
              key={active}
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1,    opacity: 1 }}
              exit={{    scale: 0.88, opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[active].src}
                alt={`Photo ${active + 1}`}
                className={styles.lightboxImg}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "flex";
                }}
              />
              <div className={styles.lightboxPlaceholder}>
                <span>📸</span>
                <small>Add photo {active + 1}</small>
              </div>
              <p className={styles.lightboxHint}>{active + 1} / {photos.length}</p>
            </motion.div>

            {/* arrows below the card — no overlap on small screens */}
            <div className={styles.navRow} onClick={(e) => e.stopPropagation()}>
              <button className={styles.nav} onClick={prev} aria-label="Previous photo">‹</button>
              <button className={styles.nav} onClick={next} aria-label="Next photo">›</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
