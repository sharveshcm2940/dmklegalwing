import Link from "next/link";
import { requestReset } from "../../actions/auth";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { Field } from "@/components/admin/fields";

export const metadata = { title: "Reset password" };

export default function ForgotPage() {
  return (
    <div className="a-auth__card">
      <h1>Reset your password</h1>
      <p className="a-muted">Enter the email address of your administrator account. We will send a single-use link that expires in one hour.</p>
      <ActionForm action={requestReset}>
        <div className="a-stack">
          <Field label="Email address" name="email" type="email" required autoComplete="username" />
          <SubmitButton pendingText="Sending…">Send reset link</SubmitButton>
        </div>
      </ActionForm>
      <p className="a-auth__link">
        <Link href="/admin/login">← Back to sign in</Link>
      </p>
    </div>
  );
}
