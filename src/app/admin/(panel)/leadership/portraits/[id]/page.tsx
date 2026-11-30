import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { Check, Field, Fieldset, PageTitle, Select } from "@/components/admin/fields";
import { ActionForm, ConfirmButton, ImageInput, SubmitButton } from "@/components/admin/forms";
import { savePortrait, deletePortrait } from "../../../../actions/leadership";

export const metadata = { title: "Homepage portrait" };

export default async function PortraitPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser(AREA_ROLE.leadership);
  const { id } = await params;
  const p = id === "new" ? null : await db.portrait.findUnique({ where: { id } });
  if (id !== "new" && !p) notFound();
  return (
    <>
      <Link href="/admin/leadership#portraits" className="a-crumb">
        ← Leadership
      </Link>
      <PageTitle title={p ? p.nameEn : "Add homepage portrait"} subtitle="Lineage portraits appear in the homepage hero; Legal Wing portraits in the leadership showcase." />
      <ActionForm action={savePortrait} encType>
        <input type="hidden" name="id" value={p?.id ?? ""} />
        <div className="a-form-layout">
          <Fieldset legend="Portrait">
            <Field label="Name (English)" name="nameEn" defaultValue={p?.nameEn} required />
            <Field label="பெயர் (Tamil)" name="nameTa" defaultValue={p?.nameTa} lang="ta" required />
            <Field label="Caption / role (English)" name="captionEn" defaultValue={p?.captionEn} />
            <Field label="விளக்கம் (Tamil)" name="captionTa" defaultValue={p?.captionTa} lang="ta" />
            <Field label="Years" name="years" defaultValue={p?.years} maxLength={40} hint="e.g. 1909 – 1969" />
            <Select
              label="Where it appears"
              name="kind"
              defaultValue={p?.kind}
              options={[
                { value: "LINEAGE", label: "Homepage hero — lineage" },
                { value: "WING", label: "Leadership showcase — Legal Wing" },
              ]}
            />
            <Field label="Display order" name="sortOrder" type="number" defaultValue={p?.sortOrder ?? 0} />
          </Fieldset>
          <aside className="a-form-side">
            <section className="a-panel">
              <div className="a-panel__body a-stack">
                <ImageInput name="photo" label="Photograph" current={p?.photo} />
                <Check name="active" label="Show on the website" defaultChecked={p?.active ?? true} />
                <SubmitButton>Save portrait</SubmitButton>
              </div>
            </section>
            {p && (
              <ConfirmButton message="Delete this portrait?" formAction={deletePortrait} name="id" value={p.id}>
                Delete portrait
              </ConfirmButton>
            )}
          </aside>
        </div>
      </ActionForm>
    </>
  );
}
