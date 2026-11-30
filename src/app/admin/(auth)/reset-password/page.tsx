import Link from "next/link";
import { resetPassword } from "../../actions/auth";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { Field } from "@/components/admin/fields";

export const metadata = { title: "Choose a new password" };

export default async function ResetPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <div className="a-auth__card">
      <h1>Choose a new password</h1>
      <p className="a-muted">At least 12 characters, with upper-case and lower-case letters and a number. All existing sessions will be signed out.</p>
      {!token ? (
        <p className="a-alert a-alert--error">This link is incomplete. Request a new reset link.</p>
      ) : (
        <ActionForm action={resetPassword}>
          <input type="hidden" name="token" value={token} />
          <div className="a-stack">
            <Field label="New password" name="password" type="password" required autoComplete="new-password" />
            <Field label="Confirm new password" name="confirm" type="password" required autoComplete="new-password" />
            <SubmitButton>Set password</SubmitButton>
          </div>
        </ActionForm>
      )}
      <p className="a-auth__link">
        <Link href="/admin/forgot-password">Request a new link</Link>
      </p>
    </div>
  );
}
