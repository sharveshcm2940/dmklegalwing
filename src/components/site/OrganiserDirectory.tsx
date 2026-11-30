"use client";

import { useMemo, useState } from "react";
import Tel from "./Tel";

type Row = { id: string; serial: number | null; district: string; districtEn: string; name: string; region: string; phones: string };

type Labels = Record<
  | "search"
  | "region"
  | "allRegions"
  | "tamilNadu"
  | "puducherry"
  | "district"
  | "organiser"
  | "phone"
  | "sort"
  | "sortAZ"
  | "sortZA"
  | "sortSerial"
  | "noResults"
  | "hidden"
  | "showing"
  | "of"
  | "placeholder"
  | "all",
  string
>;

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export default function OrganiserDirectory({ rows, labels, initialQuery }: { rows: Row[]; labels: Labels; initialQuery: string }) {
  const [q, setQ] = useState(initialQuery);
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState<"az" | "za" | "serial">("az");
  const [letter, setLetter] = useState("");

  const letters = useMemo(() => [...new Set(rows.map((r) => r.district.charAt(0).toUpperCase()))].sort((a, b) => a.localeCompare(b)), [rows]);

  const list = useMemo(() => {
    const nq = norm(q);
    let out = rows.filter(
      (r) =>
        (!region || r.region === region) &&
        (!letter || r.district.charAt(0).toUpperCase() === letter) &&
        (!nq || norm(`${r.district} ${r.districtEn} ${r.name}`).includes(nq)),
    );
    out = [...out].sort((a, b) =>
      sort === "serial" ? (a.serial ?? 999) - (b.serial ?? 999) : sort === "az" ? a.district.localeCompare(b.district) : b.district.localeCompare(a.district),
    );
    return out;
  }, [rows, q, region, sort, letter]);

  return (
    <div>
      <div className="directory-tools">
        <label className="field field--grow">
          <span>{labels.search}</span>
          <input
            className="input search-input"
            type="search"
            value={q}
            placeholder={labels.placeholder}
            onChange={(e) => {
              setQ(e.target.value);
              setLetter("");
            }}
            aria-controls="organiser-table"
          />
        </label>
        <label className="field">
          <span>{labels.region}</span>
          <select className="select" value={region} onChange={(e) => setRegion(e.target.value)} aria-controls="organiser-table">
            <option value="">{labels.allRegions}</option>
            <option value="TAMIL_NADU">{labels.tamilNadu}</option>
            <option value="PUDUCHERRY">{labels.puducherry}</option>
          </select>
        </label>
        <label className="field">
          <span>{labels.sort}</span>
          <select className="select" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-controls="organiser-table">
            <option value="az">{labels.sortAZ}</option>
            <option value="za">{labels.sortZA}</option>
            <option value="serial">{labels.sortSerial}</option>
          </select>
        </label>
      </div>

      <div className="alpha" role="group" aria-label="Filter by first letter">
        <button type="button" aria-pressed={letter === ""} onClick={() => setLetter("")} style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", padding: "0 0.6rem" }}>
          {labels.all}
        </button>
        {letters.map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={letter === l}
            onClick={() => {
              setLetter(letter === l ? "" : l);
              setQ("");
            }}
          >
            {l}
          </button>
        ))}
      </div>

      <table className="dir-table" id="organiser-table">
        <caption aria-live="polite">
          {labels.showing} {list.length} {labels.of} {rows.length}
        </caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">{labels.district}</th>
            <th scope="col">{labels.organiser}</th>
            <th scope="col">{labels.phone}</th>
          </tr>
        </thead>
        <tbody>
          {list.map((r) => (
            <tr key={r.id}>
              <td className="dir-table__serial">{r.serial ? String(r.serial).padStart(2, "0") : "—"}</td>
              <td>
                <span className="dir-table__district">{r.district}</span>
                <br />
                <span className="dir-table__region">{r.region === "PUDUCHERRY" ? labels.puducherry : labels.tamilNadu}</span>
              </td>
              <td className="dir-table__name">{r.name}</td>
              <td>
                <Tel phones={r.phones} show={!!r.phones} hiddenLabel={labels.hidden} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {list.length === 0 && <p className="lead-text" style={{ marginTop: "2rem" }}>{labels.noResults}</p>}
    </div>
  );
}
