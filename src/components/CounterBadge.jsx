import { useState, useEffect } from "react";
import { coupleInfo } from "../data/content";
import styles from "./CounterBadge.module.css";

function getDiff(start) {
  const now  = new Date();
  const diff = now - start;

  const totalHours = Math.floor(diff / 1000 / 60 / 60);
  const totalDays  = Math.floor(totalHours / 24);

  let months = (now.getFullYear() - start.getFullYear()) * 12;
  months += now.getMonth() - start.getMonth();
  if (now.getDate() < start.getDate()) months--;

  return { months: Math.max(0, months), days: totalDays, hours: totalHours };
}

export default function CounterBadge() {
  const [t, setT] = useState(() => getDiff(coupleInfo.startDate));

  useEffect(() => {
    const id = setInterval(() => setT(getDiff(coupleInfo.startDate)), 60_000);
    return () => clearInterval(id);
  }, []);

  const items = [
    { value: t.months, label: "months" },
    { value: t.days,   label: "days"   },
    { value: t.hours.toLocaleString(), label: "hours" },
  ];

  return (
    <div className={styles.row}>
      {items.map(({ value, label }) => (
        <div className={styles.pill} key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
