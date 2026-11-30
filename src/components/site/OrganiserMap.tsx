"use client";

import { useMemo, useRef, useState } from "react";
import mapData from "@/data/tn-districts.json";
import { ADMIN_DISTRICTS } from "@/lib/districts";
import { formatPhone, splitPhones } from "@/lib/format";

export type MapUnit = { id: string; unit: string; unitTa?: string | null; name: string; phones: string; adminDistrict: string | null };

type Labels = {
  selected: string;
  choose: string;
  units: string;
  unit: string;
  none: string;
  ut: string;
  hint: string;
  numberOnRequest: string;
  mergedNote: string;
};

const DIRECTIONS: Record<string, { en: string; ta: string }> = {
  NORTH: { en: "North", ta: "வடக்கு" },
  SOUTH: { en: "South", ta: "தெற்கு" },
  EAST: { en: "East", ta: "கிழக்கு" },
  WEST: { en: "West", ta: "மேற்கு" },
  CENTRAL: { en: "Central", ta: "மத்திய" },
  CITY: { en: "City", ta: "மாநகர்" },
  "NORTH EAST": { en: "North East", ta: "வடகிழக்கு" },
  "SOUTH WEST": { en: "South West", ta: "தென்மேற்கு" },
};

function direction(unit: string, lang: "en" | "ta") {
  const m = unit.toUpperCase().match(/\s(NORTH EAST|SOUTH WEST|NORTH|SOUTH|EAST|WEST|CENTRAL|CITY)$/);
  return m ? DIRECTIONS[m[1]][lang] : "";
}

const titleCase = (s: string) => s.toLowerCase().replace(/(^|[\s/(-])([a-z])/g, (_, a, b) => a + b.toUpperCase());

export default function OrganiserMap({ units, lang, labels }: { units: MapUnit[]; lang: "en" | "ta"; labels: Labels }) {
  // A selection is a shape name on the map, or the key of a Union Territory district.
  const [selected, setSelectedState] = useState("Chennai");
  const [hover, setHover] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // On narrow screens the result panel sits below the map, so bring it into view.
  const setSelected = (s: string) => {
    setSelectedState(s);
    if (window.matchMedia("(max-width: 900px)").matches) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
    }
  };

  const keysForShape = (shape: string) => {
    const keys = ADMIN_DISTRICTS.filter((d) => d.shape === shape || (d.ut && d.key === shape)).map((d) => d.key);
    return keys.length ? keys : [shape];
  };
  const countFor = useMemo(() => {
    const c: Record<string, number> = {};
    for (const u of units) if (u.adminDistrict) c[u.adminDistrict] = (c[u.adminDistrict] ?? 0) + 1;
    return (shape: string) => keysForShape(shape).reduce((n, k) => n + (c[k] ?? 0), 0);
  }, [units]);

  const label = (shape: string) =>
    keysForShape(shape)
      .map((k) => {
        const d = ADMIN_DISTRICTS.find((x) => x.key === k);
        return d ? d[lang] : k;
      })
      .join(" & ");
  const altLabel = (shape: string) =>
    keysForShape(shape)
      .map((k) => {
        const d = ADMIN_DISTRICTS.find((x) => x.key === k);
        return d ? d[lang === "ta" ? "en" : "ta"] : k;
      })
      .join(" & ");

  const selectedKeys = keysForShape(selected);
  const selectedUnits = units.filter((u) => u.adminDistrict && selectedKeys.includes(u.adminDistrict));
  const focus = hover ?? selected;
  const uts = ADMIN_DISTRICTS.filter((d) => d.ut);

  return (
    <div className="dmap">
      <div className="dmap__canvas">
        <label className="dmap__select">
          <span className="sr-only">{labels.choose}</span>
          <select className="select" value={selected} onChange={(e) => setSelected(e.target.value)}>
            {mapData.districts
              .map((d) => d.name)
              .concat(uts.map((u) => u.key))
              .sort((a, b) => label(a).localeCompare(label(b)))
              .map((s) => (
                <option key={s} value={s}>
                  {label(s)} ({countFor(s)})
                </option>
              ))}
          </select>
        </label>
        <svg viewBox={mapData.viewBox} className="dmap__svg" role="group" aria-label={labels.choose}>
          {mapData.districts.map((d, i) => {
            const n = countFor(d.name);
            const isSel = d.name === selected;
            return (
              <path
                key={d.name}
                d={d.d}
                style={{ ["--i" as string]: i }}
                className={`dmap__d${n ? "" : " dmap__d--empty"}${isSel ? " is-selected" : ""}`}
                tabIndex={0}
                role="button"
                aria-pressed={isSel}
                aria-label={`${label(d.name)}: ${n} ${labels.units}`}
                onClick={() => setSelected(d.name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(d.name);
                  }
                }}
                onMouseEnter={() => setHover(d.name)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(d.name)}
                onBlur={() => setHover(null)}
              />
            );
          })}
          {/* Draw the selected district last so its outline sits on top. */}
          {mapData.districts
            .filter((d) => d.name === selected)
            .map((d) => (
              <path key="sel" d={d.d} className="dmap__outline" aria-hidden="true" />
            ))}
        </svg>
        <p className="dmap__caption" aria-live="polite">
          <strong>
            {label(focus)} <span lang={lang === "ta" ? "en" : "ta"}>({altLabel(focus)})</span>
          </strong>
          <span>
            {countFor(focus)} {labels.units}
          </span>
        </p>
        <div className="dmap__ut">
          <span>{labels.ut}</span>
          {uts.map((u) => (
            <button key={u.key} type="button" className="chip" aria-current={selected === u.key ? "true" : undefined} onClick={() => setSelected(u.key)}>
              {u[lang]} ({countFor(u.key)})
            </button>
          ))}
        </div>
        <p className="dmap__hint">{labels.hint}</p>
      </div>

      <div className="dmap__panel" aria-live="polite" ref={panelRef}>
        <p className="eyebrow">{labels.selected}</p>
        <h3 className="dmap__title">{label(selected)}</h3>
        {selectedKeys.length > 1 && <p className="dmap__note">{labels.mergedNote}</p>}
        {selectedUnits.length === 0 ? (
          <p className="dmap__none">{labels.none}</p>
        ) : (
          <ol className="dmap__cards">
            {selectedUnits.map((u, i) => {
              const dir = direction(u.unit, lang);
              const phones = splitPhones(u.phones);
              return (
                <li key={u.id} className={`dmap__card${i === 0 ? " dmap__card--lead" : ""}`}>
                  <p className="dmap__unit">
                    {labels.unit} {i + 1}
                    {dir ? ` · ${dir}` : ""}
                  </p>
                  <p className="dmap__unitname">{lang === "ta" && u.unitTa ? u.unitTa : titleCase(u.unit)}</p>
                  <p className="dmap__person">{u.name}</p>
                  <div className="dmap__phones">
                    {phones.length ? (
                      phones.map((p) => (
                        <a key={p} href={`tel:+91${p.replace(/^\+?91/, "")}`} className="dmap__call">
                          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"
                              fill="currentColor"
                            />
                          </svg>
                          {formatPhone(p)}
                        </a>
                      ))
                    ) : (
                      <span className="tel tel--muted">{labels.numberOnRequest}</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
