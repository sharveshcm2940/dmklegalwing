import type { Leader } from "@prisma/client";
import { LEADER_GROUPS } from "@/lib/taxonomy";
import { Check, Field, Fieldset, Select } from "@/components/admin/fields";
import { ActionForm, ConfirmButton, ImageInput, SubmitButton } from "@/components/admin/forms";
import { saveLeader, deleteLeader } from "../../actions/leadership";

export default function LeaderForm({ l }: { l?: Leader | null }) {
  return (
    <ActionForm action={saveLeader} encType>
      <input type="hidden" name="id" value={l?.id ?? ""} />
      <div className="a-form-layout">
        <div>
          <Fieldset legend="Profile">
            <Field label="பெயர் (name in Tamil)" name="nameTa" defaultValue={l?.nameTa} lang="ta" required maxLength={200} />
            <Field label="Name in English" name="nameEn" defaultValue={l?.nameEn} maxLength={200} hint="Optional. Leave empty until the spelling is approved." />
            <Select label="Group" name="group" defaultValue={l?.group} options={LEADER_GROUPS.map((g) => ({ value: g.key, label: g.en }))} />
            <Field label="Display order" name="sortOrder" type="number" defaultValue={l?.sortOrder ?? 0} />
            <Field label="Designation (English)" name="designationEn" defaultValue={l?.designationEn} required maxLength={200} />
            <Field label="பதவி (Tamil)" name="designationTa" defaultValue={l?.designationTa} lang="ta" required maxLength={300} />
            <Field label="Location (English)" name="locationEn" defaultValue={l?.locationEn} maxLength={150} />
            <Field label="இடம் (Tamil)" name="locationTa" defaultValue={l?.locationTa} lang="ta" maxLength={200} />
          </Fieldset>
          <Fieldset legend="Contact">
            <Field label="Phone number(s)" name="phone" type="tel" defaultValue={l?.phone} maxLength={60} hint="Separate multiple numbers with commas." />
            <div style={{ alignSelf: "end" }}>
              <Check name="showPhone" label="Publish this number on the website" defaultChecked={l?.showPhone ?? false} hint="Only when approved for publication." />
            </div>
          </Fieldset>
        </div>
        <aside className="a-form-side">
          <section className="a-panel">
            <div className="a-panel__body a-stack">
              <ImageInput name="photo" label="Portrait photograph" current={l?.photo} />
              {l?.photo && <Check name="removePhoto" label="Remove photograph" />}
              <Check name="active" label="Show on the website" defaultChecked={l?.active ?? true} />
              <SubmitButton>Save profile</SubmitButton>
            </div>
          </section>
          {l && (
            <ConfirmButton message="Delete this profile? This cannot be undone." formAction={deleteLeader} name="id" value={l.id}>
              Delete profile
            </ConfirmButton>
          )}
        </aside>
      </div>
    </ActionForm>
  );
}
