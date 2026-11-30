import { db } from "@/lib/db";
import { requireUser, ROLE_LABEL, type Role } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { Field, Fieldset, PageTitle, Select } from "@/components/admin/fields";
import { ActionForm, ConfirmButton, Flash, SubmitButton, ValueButton } from "@/components/admin/forms";
import { createUser, updateUser } from "../../actions/system";
import { adminIssueReset } from "../../actions/auth";

export const metadata = { title: "Users & roles" };

const ROLE_OPTIONS = [
  { value: "EDITOR", label: "Editor — activities, news, resources, gallery" },
  { value: "ADMIN", label: "Administrator — plus leadership, organisers, messages, settings" },
  { value: "SUPER_ADMIN", label: "Super administrator — plus users, audit log, backups" },
];

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const me = await requireUser("SUPER_ADMIN");
  const { msg } = await searchParams;
  const users = await db.user.findMany({ orderBy: { createdAt: "asc" }, include: { _count: { select: { sessions: true } } } });

  return (
    <>
      <Flash message={msg === "updated" ? "User updated." : undefined} />
      {msg === "self" && <p className="a-alert a-alert--error">You cannot deactivate, delete or demote your own account.</p>}
      <PageTitle title="Users & roles" subtitle="Role-based access. Every change here is recorded in the audit log." />

      <section className="a-panel">
        <div className="a-table-wrap">
          <table className="a-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last sign-in</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const locked = u.lockedUntil && u.lockedUntil > new Date();
                return (
                  <tr key={u.id}>
                    <td>
                      <strong>{u.name}</strong>
                      {u.id === me.id && <span className="a-badge a-badge--muted" style={{ marginLeft: 6 }}>You</span>}
                      <div className="a-hint">{u.email}</div>
                    </td>
                    <td>
                      <form action={updateUser} style={{ display: "flex", gap: 6 }}>
                        <input type="hidden" name="id" value={u.id} />
                        <input type="hidden" name="op" value="role" />
                        <select className="a-input" name="role" defaultValue={u.role} style={{ minHeight: 32, width: "auto" }} aria-label="Role">
                          {(["EDITOR", "ADMIN", "SUPER_ADMIN"] as Role[]).map((r) => (
                            <option key={r} value={r}>
                              {ROLE_LABEL[r]}
                            </option>
                          ))}
                        </select>
                        <button className="a-btn a-btn--ghost a-btn--sm">Set</button>
                      </form>
                    </td>
                    <td>
                      {u.active ? <span className="a-badge a-badge--published">Active</span> : <span className="a-badge a-badge--draft">Deactivated</span>}
                      {locked && <span className="a-badge a-badge--new" style={{ marginLeft: 4 }}>Locked</span>}
                      <div className="a-hint">{u._count.sessions} session(s)</div>
                    </td>
                    <td>{u.lastLoginAt ? formatDate(u.lastLoginAt, "en", { hour: "2-digit", minute: "2-digit" }) : "Never"}</td>
                    <td>
                      {u.id !== me.id && (
                        <form action={updateUser} className="a-table__actions">
                          <input type="hidden" name="id" value={u.id} />
                          {locked && (
                            <ValueButton name="op" value="unlock">
                              Unlock
                            </ValueButton>
                          )}
                          <ValueButton name="op" value="toggle">
                            {u.active ? "Deactivate" : "Activate"}
                          </ValueButton>
                          <ValueButton name="op" value="signout" className="a-btn a-btn--ghost a-btn--sm">
                            Sign out everywhere
                          </ValueButton>
                          <ConfirmButton message={`Delete the account ${u.email}? This cannot be undone.`} name="op" value="delete" small>
                            Delete
                          </ConfirmButton>
                        </form>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <div className="a-two">
        <ActionForm action={createUser}>
          <Fieldset legend="Add a user" description="Set a temporary password and share it securely. The user should change it under My account.">
            <Field label="Full name" name="name" required maxLength={120} />
            <Field label="Email address" name="email" type="email" required maxLength={200} autoComplete="off" />
            <div className="a-span">
              <Select label="Role" name="role" options={ROLE_OPTIONS} />
            </div>
            <Field label="Temporary password" name="password" type="password" required autoComplete="new-password" span hint="12+ characters with upper-case, lower-case and a number." />
          </Fieldset>
          <SubmitButton>Create account</SubmitButton>
        </ActionForm>

        <ActionForm action={adminIssueReset}>
          <Fieldset legend="Issue a password-reset link" description="For a user who cannot receive email. The link works once and expires in one hour.">
            <div className="a-span">
              <Select label="User" name="id" options={users.map((u) => ({ value: u.id, label: `${u.name} — ${u.email}` }))} />
            </div>
          </Fieldset>
          <SubmitButton variant="secondary">Generate link</SubmitButton>
        </ActionForm>
      </div>
    </>
  );
}
