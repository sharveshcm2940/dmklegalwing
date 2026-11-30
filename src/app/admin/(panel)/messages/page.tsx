import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { PageTitle } from "@/components/admin/fields";
import { ConfirmButton, ValueButton } from "@/components/admin/forms";
import { updateMessage } from "../../actions/system";

export const metadata = { title: "Messages" };

export default async function MessagesAdmin({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  await requireUser(AREA_ROLE.messages);
  const { view } = await searchParams;
  const archived = view === "archived";
  const items = await db.contactMessage.findMany({
    where: archived ? { status: "ARCHIVED" } : { status: { not: "ARCHIVED" } },
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return (
    <>
      <PageTitle
        title="Messages"
        subtitle="Enquiries submitted through the public contact form."
        actions={
          <>
            <Link href="/admin/messages" className={`a-btn ${archived ? "a-btn--ghost" : "a-btn--secondary"}`}>
              Inbox
            </Link>
            <Link href="/admin/messages?view=archived" className={`a-btn ${archived ? "a-btn--secondary" : "a-btn--ghost"}`}>
              Archived
            </Link>
          </>
        }
      />
      {items.length === 0 ? (
        <section className="a-panel">
          <p className="a-empty">{archived ? "No archived messages." : "No messages. New enquiries from the contact form will appear here."}</p>
        </section>
      ) : (
        items.map((m) => (
          <article key={m.id} className="a-panel" style={m.status === "NEW" ? { borderLeft: "3px solid var(--red)" } : undefined}>
            <div className="a-panel__head">
              <h2>
                {m.subject} {m.status === "NEW" && <span className="a-badge a-badge--new">New</span>}
              </h2>
              <span className="a-hint">{formatDate(m.createdAt, "en", { hour: "2-digit", minute: "2-digit" })}</span>
            </div>
            <div className="a-panel__body">
              <p className="a-hint" style={{ marginTop: 0 }}>
                <strong style={{ color: "var(--black)" }}>{m.name}</strong> · {m.category}
                {m.email && (
                  <>
                    {" "}
                    · <a href={`mailto:${m.email}`}>{m.email}</a>
                  </>
                )}
                {m.phone && (
                  <>
                    {" "}
                    · <a href={`tel:${m.phone}`}>{m.phone}</a>
                  </>
                )}
              </p>
              <p style={{ whiteSpace: "pre-wrap", margin: "0.75rem 0 1rem" }}>{m.message}</p>
              <form action={updateMessage} className="a-actions">
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="back" value={archived ? "archived" : ""} />
                {m.status === "NEW" && (
                  <ValueButton name="op" value="READ">
                    Mark as read
                  </ValueButton>
                )}
                {m.status !== "ARCHIVED" ? (
                  <ValueButton name="op" value="ARCHIVED" className="a-btn a-btn--ghost a-btn--sm">
                    Archive
                  </ValueButton>
                ) : (
                  <ValueButton name="op" value="READ" className="a-btn a-btn--ghost a-btn--sm">
                    Move to inbox
                  </ValueButton>
                )}
                <ConfirmButton message="Delete this message permanently?" name="op" value="delete" small>
                  Delete
                </ConfirmButton>
              </form>
            </div>
          </article>
        ))
      )}
    </>
  );
}
