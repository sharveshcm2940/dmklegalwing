import Link from "next/link";
import { requireUser, hasRole, ROLE_LABEL, AREA_ROLE, type Role } from "@/lib/auth";
import { db } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { logout } from "../actions/auth";
import AdminNav from "@/components/admin/AdminNav";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("EDITOR");
  const s = await getSettings();
  const unread = hasRole(user.role, "ADMIN") ? await db.contactMessage.count({ where: { status: "NEW" } }) : 0;

  const groups: { title: string; items: { href: string; label: string; min: Role; badge?: number }[] }[] = [
    { title: "Overview", items: [{ href: "/admin", label: "Dashboard", min: "EDITOR" }] },
    {
      title: "Content",
      items: [
        { href: "/admin/activities", label: "Activities", min: AREA_ROLE.content },
        { href: "/admin/news", label: "News & announcements", min: AREA_ROLE.content },
        { href: "/admin/resources", label: "Resources", min: AREA_ROLE.content },
        { href: "/admin/gallery", label: "Gallery", min: AREA_ROLE.content },
      ],
    },
    {
      title: "Organisation",
      items: [
        { href: "/admin/leadership", label: "Leadership", min: AREA_ROLE.leadership },
        { href: "/admin/organisers", label: "District organisers", min: AREA_ROLE.organisers },
        { href: "/admin/messages", label: "Messages", min: AREA_ROLE.messages, badge: unread },
      ],
    },
    {
      title: "System",
      items: [
        { href: "/admin/settings", label: "Website settings", min: AREA_ROLE.settings },
        { href: "/admin/users", label: "Users & roles", min: AREA_ROLE.users },
        { href: "/admin/audit", label: "Audit log", min: AREA_ROLE.audit },
        { href: "/admin/account", label: "My account", min: "EDITOR" },
      ],
    },
  ];

  const visible = groups
    .map((g) => ({ ...g, items: g.items.filter((i) => hasRole(user.role, i.min)).map(({ min: _m, ...rest }) => rest) }))
    .filter((g) => g.items.length);

  return (
    <div className="a-shell">
      <aside className="a-sidebar">
        <Link href="/admin" className="a-brand">
          <img src={s.site.logo} alt="" width={40} height={37} />
          <span>
            <strong>{s.site.nameEn}</strong>
            <small>Administration</small>
          </span>
        </Link>
        <AdminNav groups={visible} />
        <div className="a-sidebar__foot">
          <Link href="/" target="_blank" className="a-sidebar__site">
            View public website ↗
          </Link>
          <a
            href="https://www.onesash.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="a-sidebar__onesash-card"
            title="Developed by OneSash"
          >
            <img
              src="/images/onesash-dark.png"
              alt="OneSash"
              className="a-sidebar__onesash-img"
            />
            <div className="a-sidebar__onesash-text">
              <span className="a-sidebar__onesash-by">Developed by</span>
              <span className="a-sidebar__onesash-brand">OneSash ↗</span>
            </div>
          </a>
        </div>
      </aside>
      <div className="a-main">
        <header className="a-topbar">
          <div className="a-topbar__user">
            <span className="a-avatar" aria-hidden="true">
              {user.name
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </span>
            <span>
              <strong>{user.name}</strong>
              <small>
                {ROLE_LABEL[user.role as Role]} · {user.email}
              </small>
            </span>
          </div>
          <form action={logout}>
            <button className="a-btn a-btn--ghost a-btn--sm" type="submit">
              Sign out
            </button>
          </form>
        </header>
        <main className="a-content">{children}</main>
        <footer className="a-footer">
          <div className="a-footer__left">
            <strong>DMK Legal Wing Administration</strong>
            <span>Official Content Management System</span>
          </div>
          <a
            href="https://www.onesash.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="a-footer__onesash-badge"
          >
            <div className="a-footer__onesash-meta">
              <span className="a-footer__onesash-lbl">Engineered & Developed by</span>
              <strong className="a-footer__onesash-name">OneSash ↗</strong>
            </div>
            <img
              src="/images/onesash-dark.png"
              alt="OneSash"
              className="a-footer__onesash-img"
            />
          </a>
        </footer>
      </div>
    </div>
  );
}
