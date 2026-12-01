"use client";

import { useEffect, useState } from "react";

type Holiday = { date: string; localName: string; name: string };

const COUNTRIES = [
  { code: "MX", label: "México" },
  { code: "ES", label: "España" },
  { code: "US", label: "Estados Unidos" },
  { code: "AR", label: "Argentina" },
  { code: "CO", label: "Colombia" },
];

export default function HolidayList() {
  const [country, setCountry] = useState("MX");
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );

  useEffect(() => {
    let active = true;
    setStatus("loading");
    fetch(`/api/holidays?country=${country}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (data.error) {
          setStatus("error");
          return;
        }
        setHolidays(data.holidays ?? []);
        setStatus("ready");
      })
      .catch(() => active && setStatus("error"));
    return () => {
      active = false;
    };
  }, [country]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="font-display text-2xl sm:text-3xl italic text-snow">
          Días festivos de diciembre
        </h2>
        <label className="text-sm text-snow/70">
          País{" "}
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="ml-2 bg-pine-900 border border-snow/20 rounded-md px-3 py-1.5 text-snow focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-400"
          >
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {status === "loading" && (
        <p className="text-snow/60">Consultando festivos…</p>
      )}

      {status === "error" && (
        <p className="text-berry-600 bg-snow/5 border border-berry-600/40 rounded-md px-4 py-3">
          No pudimos consultar la API de días festivos en este momento.
          Inténtalo de nuevo más tarde.
        </p>
      )}

      {status === "ready" && holidays.length === 0 && (
        <p className="text-snow/60">
          No hay días festivos registrados en diciembre para este país.
        </p>
      )}

      {status === "ready" && holidays.length > 0 && (
        <ul className="divide-y divide-snow/10 border-y border-snow/10">
          {holidays.map((h) => (
            <li
              key={h.date}
              className="flex items-baseline justify-between py-3"
            >
              <span className="text-snow/90">{h.localName}</span>
              <span className="font-display text-ember-400 tabular-nums">
                {new Date(h.date + "T00:00:00").toLocaleDateString("es", {
                  day: "2-digit",
                  month: "long",
                })}
              </span>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-xs text-snow/40">
        Datos de días festivos vía la API pública de Nager.Date.
      </p>
    </div>
  );
}
