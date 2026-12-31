"use client";

import { useEffect, useState } from "react";
import indiaData from "@/content/india.json";
import styles from "./SeasonalGreetingBanner.module.css";

const greeting = indiaData.seasonalGreeting;

const PRIMARY_RAYS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * 30 * Math.PI) / 180;
  const outerR = i % 2 === 0 ? 22.5 : 18;
  const innerR = 5.5;
  const emberR = outerR + 3.6;
  return {
    key: i,
    x1: +(30 + Math.cos(angle) * innerR).toFixed(2),
    y1: +(30 + Math.sin(angle) * innerR).toFixed(2),
    x2: +(30 + Math.cos(angle) * outerR).toFixed(2),
    y2: +(30 + Math.sin(angle) * outerR).toFixed(2),
    tipR: i % 2 === 0 ? 1.45 : 1.05,
    showEmber: i % 2 === 0,
    ex: +(30 + Math.cos(angle) * emberR).toFixed(2),
    ey: +(30 + Math.sin(angle) * emberR).toFixed(2),
    major: i % 2 === 0,
  };
});

const SECONDARY_RAYS = Array.from({ length: 12 }, (_, i) => {
  const angle = ((i * 30 + 15) * Math.PI) / 180;
  const innerR = 4.5;
  const outerR = i % 2 === 0 ? 13.8 : 11.4;
  return {
    key: i,
    x1: +(30 + Math.cos(angle) * innerR).toFixed(2),
    y1: +(30 + Math.sin(angle) * innerR).toFixed(2),
    x2: +(30 + Math.cos(angle) * outerR).toFixed(2),
    y2: +(30 + Math.sin(angle) * outerR).toFixed(2),
    violet: i % 2 === 1,
  };
});

const WILLOW_ARCS = Array.from({ length: 10 }, (_, i) => {
  const deg = i * 36 - 18;
  const rad = (deg * Math.PI) / 180;
  const cx = 46;
  const cy = 22;
  const dist = i % 2 === 0 ? 19.5 : 15;
  const endX = cx + Math.cos(rad) * dist;
  // Gentle downward droop simulating gravity-kissed willow sparks
  const droop = i % 2 === 0 ? 4.4 : 3;
  const endY = cy + Math.sin(rad) * dist + droop;
  const ctrlX = cx + Math.cos(rad) * (dist * 0.58);
  const ctrlY = cy + Math.sin(rad) * (dist * 0.58) - 1.2;
  return {
    key: i,
    d: `M${cx} ${cy} Q${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${endX.toFixed(2)} ${endY.toFixed(2)}`,
    ex: +endX.toFixed(2),
    ey: +endY.toFixed(2),
    major: i % 2 === 0,
  };
});

const WILLOW_INNER = Array.from({ length: 8 }, (_, i) => {
  const rad = ((i * 45 + 22.5) * Math.PI) / 180;
  const cx = 46;
  const cy = 22;
  return {
    key: i,
    x1: +(cx + Math.cos(rad) * 3.4).toFixed(2),
    y1: +(cy + Math.sin(rad) * 3.4).toFixed(2),
    x2: +(cx + Math.cos(rad) * 8.6).toFixed(2),
    y2: +(cy + Math.sin(rad) * 8.6).toFixed(2),
  };
});

const COMPANION_RAYS = Array.from({ length: 8 }, (_, i) => {
  const rad = ((i * 45) * Math.PI) / 180;
  const cx = 17;
  const cy = 16;
  const outerR = i % 2 === 0 ? 10.6 : 7.4;
  return {
    key: i,
    x1: +(cx + Math.cos(rad) * 2.6).toFixed(2),
    y1: +(cy + Math.sin(rad) * 2.6).toFixed(2),
    x2: +(cx + Math.cos(rad) * outerR).toFixed(2),
    y2: +(cy + Math.sin(rad) * outerR).toFixed(2),
    major: i % 2 === 0,
  };
});

const AMBIENT_STARS = [
  { left: "4%", top: "24%", size: 2.5, delay: "0s", tone: "gold" },
  { left: "11%", top: "74%", size: 2, delay: "1.1s", tone: "silver" },
  { left: "18%", top: "18%", size: 3, delay: "0.4s", tone: "violet" },
  { left: "26%", top: "68%", size: 2, delay: "2s", tone: "gold" },
  { left: "34%", top: "22%", size: 2.2, delay: "1.5s", tone: "silver" },
  { left: "43%", top: "80%", size: 2.4, delay: "0.7s", tone: "gold" },
  { left: "51%", top: "16%", size: 2.8, delay: "2.3s", tone: "silver" },
  { left: "60%", top: "72%", size: 2, delay: "0.9s", tone: "violet" },
  { left: "68%", top: "20%", size: 2.5, delay: "1.7s", tone: "gold" },
  { left: "77%", top: "76%", size: 2.2, delay: "0.2s", tone: "silver" },
  { left: "85%", top: "26%", size: 2.8, delay: "1.3s", tone: "gold" },
  { left: "93%", top: "64%", size: 2.1, delay: "2.1s", tone: "violet" },
  { left: "97%", top: "28%", size: 2, delay: "0.6s", tone: "silver" },
] as const;

function SeasonalDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Warm champagne gold burst halo */}
        <radialGradient id="ny2027-gold-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF8DC" stopOpacity="0.85" />
          <stop offset="22%" stopColor="#F5D77F" stopOpacity="0.45" />
          <stop offset="58%" stopColor="#D4A745" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#31326F" stopOpacity="0" />
        </radialGradient>

        {/* Sapphire & soft violet companion halo */}
        <radialGradient id="ny2027-platinum-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="28%" stopColor="#C9DCFF" stopOpacity="0.42" />
          <stop offset="62%" stopColor="#6E57A0" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#15162F" stopOpacity="0" />
        </radialGradient>

        {/* Bright inner flash core */}
        <radialGradient id="ny2027-core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="45%" stopColor="#FFEFA8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#F5D77F" stopOpacity="0" />
        </radialGradient>

        {/* Brushed champagne gold metallic gradient */}
        <linearGradient id="ny2027-gold-metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF0" />
          <stop offset="35%" stopColor="#FCE9AE" />
          <stop offset="70%" stopColor="#DFB152" />
          <stop offset="100%" stopColor="#FFF3C8" />
        </linearGradient>

        {/* Rising rocket launch trail gradient */}
        <linearGradient id="ny2027-trail-gold" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D4A745" stopOpacity="0" />
          <stop offset="45%" stopColor="#F5D77F" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFFDF2" stopOpacity="0.95" />
        </linearGradient>

        <linearGradient id="ny2027-trail-silver" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6E57A0" stopOpacity="0" />
          <stop offset="50%" stopColor="#B8CEFA" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.92" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FireworkBurst() {
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.fireworkPrimary}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="30" cy="30" r="26" fill="url(#ny2027-gold-halo)" />

      {/* Outer champagne-gold chrysanthemum rays */}
      <g className={styles.burstOuter}>
        {PRIMARY_RAYS.map((r) => (
          <g key={r.key}>
            <line
              x1={r.x1}
              y1={r.y1}
              x2={r.x2}
              y2={r.y2}
              stroke="url(#ny2027-gold-metal)"
              strokeWidth={r.major ? 1.5 : 1.05}
              strokeLinecap="round"
            />
            <circle cx={r.x2} cy={r.y2} r={r.tipR} fill={r.major ? "#FFFDF4" : "#F8DF95"} />
            {r.showEmber && (
              <circle cx={r.ex} cy={r.ey} r="0.85" fill="#F5D77F" opacity="0.85" />
            )}
          </g>
        ))}
      </g>

      {/* Offset inner platinum & violet-silver sparks */}
      <g className={styles.burstInner}>
        {SECONDARY_RAYS.map((r) => (
          <g key={r.key}>
            <line
              x1={r.x1}
              y1={r.y1}
              x2={r.x2}
              y2={r.y2}
              stroke={r.violet ? "#D7C5FF" : "#DCE8FF"}
              strokeWidth="0.9"
              strokeLinecap="round"
              opacity="0.92"
            />
            <circle
              cx={r.x2}
              cy={r.y2}
              r="0.85"
              fill={r.violet ? "#EFE6FF" : "#FFFFFF"}
            />
          </g>
        ))}
      </g>

      {/* Bright starburst core */}
      <circle cx="30" cy="30" r="6.5" fill="url(#ny2027-core-glow)" />
      <path
        d="M30 23.5 L31.3 28.7 L36.5 30 L31.3 31.3 L30 36.5 L28.7 31.3 L23.5 30 L28.7 28.7 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function FireworkPair() {
  return (
    <svg
      viewBox="0 0 74 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.fireworkPair}
      aria-hidden="true"
      focusable="false"
    >
      {/* Rising rocket trail for main golden willow burst */}
      <path
        d="M27 54 Q34 38 46 22"
        stroke="url(#ny2027-trail-gold)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="2.5 2.5"
        opacity="0.72"
      />
      <circle cx="35.5" cy="39" r="0.8" fill="#F5D77F" opacity="0.8" />
      <circle cx="31.5" cy="46.5" r="0.65" fill="#FCE9AE" opacity="0.55" />

      {/* Rising launch trail for companion silver-violet cracker */}
      <path
        d="M7 42 Q11 29 17 16"
        stroke="url(#ny2027-trail-silver)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="2 2.2"
        opacity="0.62"
      />

      {/* Companion platinum-violet aerial burst */}
      <g className={styles.burstCompanion}>
        <circle cx="17" cy="16" r="14" fill="url(#ny2027-platinum-halo)" />
        {COMPANION_RAYS.map((r) => (
          <g key={r.key}>
            <line
              x1={r.x1}
              y1={r.y1}
              x2={r.x2}
              y2={r.y2}
              stroke={r.major ? "#E4EEFF" : "#D4C0FF"}
              strokeWidth={r.major ? 1.1 : 0.85}
              strokeLinecap="round"
            />
            <circle cx={r.x2} cy={r.y2} r={r.major ? 1 : 0.75} fill="#FFFFFF" />
          </g>
        ))}
        <path
          d="M17 11.8 L17.9 15.1 L21.2 16 L17.9 16.9 L17 20.2 L16.1 16.9 L12.8 16 L16.1 15.1 Z"
          fill="#FFFFFF"
        />
      </g>

      {/* Main champagne-gold willow firework burst */}
      <g className={styles.burstWillow}>
        <circle cx="46" cy="22" r="21" fill="url(#ny2027-gold-halo)" />
        {WILLOW_ARCS.map((arc) => (
          <g key={arc.key}>
            <path
              d={arc.d}
              stroke="url(#ny2027-gold-metal)"
              strokeWidth={arc.major ? 1.3 : 0.95}
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx={arc.ex}
              cy={arc.ey}
              r={arc.major ? 1.3 : 0.95}
              fill={arc.major ? "#FFFDF2" : "#F6DC8C"}
            />
          </g>
        ))}
        {WILLOW_INNER.map((r) => (
          <line
            key={r.key}
            x1={r.x1}
            y1={r.y1}
            x2={r.x2}
            y2={r.y2}
            stroke="#FFF4D2"
            strokeWidth="0.85"
            strokeLinecap="round"
            opacity="0.92"
          />
        ))}
        {/* Drifting gold embers below the willow burst */}
        <circle cx="38" cy="39" r="0.8" fill="#F5D77F" opacity="0.7" />
        <circle cx="54" cy="40.5" r="0.9" fill="#FCEBB6" opacity="0.75" />
        <circle cx="62" cy="36" r="0.7" fill="#DCE8FF" opacity="0.65" />
        <circle cx="48" cy="44.5" r="0.7" fill="#F5D77F" opacity="0.6" />
        {/* Core flash */}
        <circle cx="46" cy="22" r="5.5" fill="url(#ny2027-core-glow)" />
        <path
          d="M46 16.5 L47.1 20.9 L51.5 22 L47.1 23.1 L46 27.5 L44.9 23.1 L40.5 22 L44.9 20.9 Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

function GreetingItem() {
  return (
    <div className={styles.greetingItem}>
      <FireworkBurst />
      <span className={styles.messageText}>{greeting.message}</span>
      <span className={styles.yearBadge}>{greeting.year}</span>
      <span className={styles.sparkle} aria-hidden="true">✦</span>
      <span className={styles.taglineText}>{greeting.subtitle}</span>
      <FireworkPair />
    </div>
  );
}

export default function SeasonalGreetingBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const startsAt = Date.parse(greeting.startsAt);
    const expiresAt = Date.parse(greeting.expiresAt);
    if (!Number.isFinite(startsAt) || !Number.isFinite(expiresAt) || expiresAt <= startsAt) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => {
      clearTimeout(timer);
      const now = Date.now();
      setVisible(now >= startsAt && now < expiresAt);
      const nextChange = now < startsAt ? startsAt : expiresAt;
      if (now < nextChange) {
        timer = setTimeout(refresh, Math.min(Math.max(nextChange - now, 50), 2_147_483_647));
      }
    };

    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  if (!visible) return null;

  return (
    <aside
      className={styles.banner}
      aria-label="New Year 2027 greeting"
      lang="en"
      dir="ltr"
      data-seasonal-greeting
    >
      <SeasonalDefs />
      <div className={styles.skyBackdrop} aria-hidden="true">
        {AMBIENT_STARS.map((star, idx) => (
          <span
            key={idx}
            className={`${styles.ambientStar} ${styles[`star_${star.tone}`]}`}
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>
      <p className="sr-only">
        {greeting.message} {greeting.year} — {greeting.subtitle}
      </p>
      <div className={styles.viewport} aria-hidden="true">
        <div className={styles.track} data-greeting-track>
          {[0, 1].map((group) => (
            <div className={styles.group} key={group}>
              {[0, 1, 2].map((item) => (
                <GreetingItem key={item} />
              ))}
            </div>
          ))}
        </div>
        <div className={styles.still} data-greeting-static>
          <GreetingItem />
        </div>
      </div>
    </aside>
  );
}
