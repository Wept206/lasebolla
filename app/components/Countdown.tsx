"use client";

import { useEffect, useState } from "react";

function getTimeLeft() {
  const now = new Date();
  const year = now.getMonth() === 11 && now.getDate() > 25
    ? now.getFullYear() + 1
    : now.getFullYear();
  const target = new Date(year, 11, 25, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export default function Countdown() {
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft> | null>(
    null
  );

  useEffect(() => {
    setTime(getTimeLeft());
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const units: [string, number][] = [
    ["días", time?.days ?? 0],
    ["horas", time?.hours ?? 0],
    ["min", time?.minutes ?? 0],
    ["seg", time?.seconds ?? 0],
  ];

  return (
    <div
      className="flex gap-6 sm:gap-10"
      role="timer"
      aria-live="polite"
      aria-label="Tiempo restante para Navidad"
    >
      {units.map(([label, value]) => (
        <div key={label} className="flex flex-col items-center">
          <span className="font-display text-4xl sm:text-6xl tabular-nums text-ember-400">
            {time ? String(value).padStart(2, "0") : "--"}
          </span>
          <span className="mt-1 text-xs sm:text-sm text-snow/60">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
