import { requireUser, ROLE_LABEL, type Role } from "@/lib/auth";
import { Field, Fieldset, PageTitle } from "@/components/admin/fields";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { changeOwnPassword } from "../../actions/auth";

export const metadata = { title: "My account" };

export default async function AccountPage() {
  const user = await requireUser("EDITOR");
  return (
    <>
      <PageTitle title="My account" subtitle={`${user.name} · ${user.email} · ${ROLE_LABEL[user.role as Role]}`} />
      <div style={{ maxWidth: 640 }}>
        <ActionForm action={changeOwnPassword}>
          <Fieldset legend="Change password" description="At least 12 characters, with upper-case and lower-case letters and a number.">
            <Field label="Current password" name="current" type="password" required autoComplete="current-password" span />
            <Field label="New password" name="password" type="password" required autoComplete="new-password" />
            <Field label="Confirm new password" name="confirm" type="password" required autoComplete="new-password" />
          </Fieldset>
          <SubmitButton>Change password</SubmitButton>
        </ActionForm>
      </div>
    </>
  );
}
