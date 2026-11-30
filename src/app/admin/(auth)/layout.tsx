import Link from "next/link";
import { getSettings } from "@/lib/settings";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <div className="a-auth">
      <aside className="a-auth__side">
        <img src={s.site.logo} alt="" width={84} height={78} />
        <p className="a-auth__name">{s.site.nameEn}</p>
        <p className="a-auth__ta" lang="ta">
          {s.site.fullNameTa}
        </p>
        <p className="a-auth__note">Content administration. Authorised office-bearers and staff only.</p>
        <Link href="/" className="a-auth__back">
          ← Return to the public website
        </Link>
        <div className="a-auth__onesash-card">
          <span className="a-auth__onesash-tag">Engineered & Developed by</span>
          <a
            href="https://www.onesash.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="a-auth__onesash-link"
          >
            <img
              src="/images/onesash-dark.png"
              alt="OneSash"
              className="a-auth__onesash-img"
            />
            <span className="a-auth__onesash-txt">OneSash · www.onesash.co.in ↗</span>
          </a>
        </div>
      </aside>
      <main className="a-auth__main">{children}</main>
    </div>
  );
}
