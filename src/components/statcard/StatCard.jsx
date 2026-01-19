import { useState, useEffect } from "react";
import "./StatCard.css";

export default function StatCard({ value, label, description }) {
  const [count, setCount] = useState(0);

  // Extract number and suffix (e.g., "60+" -> 60, "+")
  const valueStr = String(value);
  const numberPart = parseInt(valueStr, 10);
  const suffix = isNaN(numberPart) ? "" : valueStr.replace(numberPart, "");

  useEffect(() => {
    if (isNaN(numberPart)) return;

    let startTime;
    const duration = 2000; // 2 seconds animation

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      // Easing function for smooth animation (easeOutQuad)
      const easeProgress = 1 - (1 - progress) * (1 - progress);

      setCount(Math.floor(easeProgress * numberPart));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [numberPart]);

  return (
    <div className="stat-card">
      <div className="stat-value">
        {isNaN(numberPart) ? value : `${count}${suffix}`}
      </div>
      <div className="stat-details">
        <div className="stat-label">{label}</div>
        {description && <div>{description}</div>}
      </div>
    </div>
  );
}

