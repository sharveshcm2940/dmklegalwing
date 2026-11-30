import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { login } from "../../actions/auth";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { Field } from "@/components/admin/fields";

export const metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ reset?: string }> }) {
  if (await getCurrentUser()) redirect("/admin");
  const { reset } = await searchParams;
  return (
    <div className="a-auth__card">
      <h1>Sign in</h1>
      <p className="a-muted">Use the administrator account issued to you.</p>
      {reset && <p className="a-alert a-alert--ok">Your password has been reset. Sign in with the new password.</p>}
      <ActionForm action={login}>
        <div className="a-stack">
          <Field label="Email address" name="email" type="email" required autoComplete="username" />
          <Field label="Password" name="password" type="password" required autoComplete="current-password" />
          <SubmitButton pendingText="Signing in…">Sign in</SubmitButton>
        </div>
      </ActionForm>
      <p className="a-auth__link">
        <Link href="/admin/forgot-password">Forgotten your password?</Link>
      </p>
    </div>
  );
}
