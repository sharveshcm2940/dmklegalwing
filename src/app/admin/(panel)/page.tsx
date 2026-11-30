import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser, hasRole } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { PageTitle } from "@/components/admin/fields";

export const metadata = { title: "Dashboard" };

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const user = await requireUser("EDITOR");
  const { denied } = await searchParams;
  const now = new Date();
  const [activities, newsPublished, newsDraft, newsScheduled, resources, photos, organisers, organisersPublic, leaders, unread, recent, messages] =
    await Promise.all([
      db.activity.count(),
      db.newsArticle.count({ where: { status: "PUBLISHED", publishedAt: { lte: now } } }),
      db.newsArticle.count({ where: { status: "DRAFT" } }),
      db.newsArticle.count({ where: { status: "PUBLISHED", publishedAt: { gt: now } } }),
      db.resource.count(),
      db.galleryPhoto.count(),
      db.organiser.count(),
      db.organiser.count({ where: { showPhone: true } }),
      db.leader.count(),
      db.contactMessage.count({ where: { status: "NEW" } }),
      db.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 12, include: { user: { select: { name: true } } } }),
      hasRole(user.role, "ADMIN") ? db.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 5 }) : Promise.resolve([]),
    ]);

  const stats = [
    { n: activities, l: "Activities", href: "/admin/activities" },
    { n: newsPublished, l: "Published news", href: "/admin/news?status=PUBLISHED" },
    { n: newsDraft, l: "Draft news", href: "/admin/news?status=DRAFT" },
    { n: resources, l: "Resources", href: "/admin/resources" },
    { n: photos, l: "Gallery images", href: "/admin/gallery" },
    { n: organisers, l: "Organiser records", href: "/admin/organisers" },
  ];

  return (
    <>
      {denied && <p className="a-alert a-alert--error">Your role does not have access to that area.</p>}
      <PageTitle
        title={`Welcome, ${user.name.split(" ")[0]}`}
        subtitle={formatDate(now, "en", { weekday: "long" })}
        actions={
          <>
            <Link href="/admin/activities/new" className="a-btn a-btn--secondary">
              New activity
            </Link>
            <Link href="/admin/news/new" className="a-btn a-btn--primary">
              Write news
            </Link>
          </>
        }
      />

      <div className="a-stats">
        {stats.map((s) => (
          <Link key={s.l} href={s.href} className="a-stat">
            <div className="a-stat__n">{s.n}</div>
            <div className="a-stat__l">{s.l}</div>
          </Link>
        ))}
      </div>

      {hasRole(user.role, "ADMIN") && (organisersPublic === 0 || newsScheduled > 0) && (
        <div className="a-alert a-alert--info">
          {organisersPublic === 0 && (
            <p style={{ margin: 0 }}>
              Phone numbers for all {organisers} district organisers and {leaders} office-bearers are currently <strong>hidden</strong> from the
              public site, pending publication approval. Approve them in <Link href="/admin/organisers">District organisers</Link> and{" "}
              <Link href="/admin/leadership">Leadership</Link>.
            </p>
          )}
          {newsScheduled > 0 && <p style={{ margin: "0.5rem 0 0" }}>{newsScheduled} news article(s) scheduled for future publication.</p>}
        </div>
      )}

      <div className="a-two">
        <section className="a-panel">
          <div className="a-panel__head">
            <h2>Recent administrative activity</h2>
            {hasRole(user.role, "SUPER_ADMIN") && (
              <Link href="/admin/audit" className="a-btn a-btn--ghost a-btn--sm">
                Full audit log
              </Link>
            )}
          </div>
          {recent.length === 0 ? (
            <p className="a-empty">No activity yet.</p>
          ) : (
            <ul className="a-feed">
              {recent.map((r) => (
                <li key={r.id}>
                  <span>
                    <strong>{r.user?.name ?? "System"}</strong> — {r.summary}
                  </span>
                  <time dateTime={r.createdAt.toISOString()}>
                    {formatDate(r.createdAt, "en", { day: "numeric", month: "short", year: undefined, hour: "2-digit", minute: "2-digit" })}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </section>

        {hasRole(user.role, "ADMIN") && (
          <section className="a-panel">
            <div className="a-panel__head">
              <h2>
                Messages {unread > 0 && <span className="a-badge a-badge--new">{unread} new</span>}
              </h2>
              <Link href="/admin/messages" className="a-btn a-btn--ghost a-btn--sm">
                Inbox
              </Link>
            </div>
            {messages.length === 0 ? (
              <p className="a-empty">No messages yet.</p>
            ) : (
              <ul className="a-feed">
                {messages.map((m) => (
                  <li key={m.id}>
                    <span>
                      <strong>{m.name}</strong> — {m.subject}
                    </span>
                    <time>{formatDate(m.createdAt, "en", { day: "numeric", month: "short", year: undefined })}</time>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </div>
    </>
  );
}
