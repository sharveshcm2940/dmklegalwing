import { formatPhone, splitPhones } from "@/lib/format";

export default function Tel({ phones, show, hiddenLabel }: { phones: string | null | undefined; show: boolean; hiddenLabel: string }) {
  const list = splitPhones(phones || "");
  if (!show || list.length === 0) return <span className="tel tel--muted">{hiddenLabel}</span>;
  return (
    <span className="dir-table__phones">
      {list.map((p) => (
        <a key={p} href={`tel:+91${p.replace(/^\+?91/, "")}`} className="tel">
          <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"
              fill="currentColor"
            />
          </svg>
          {formatPhone(p)}
        </a>
      ))}
    </span>
  );
}
