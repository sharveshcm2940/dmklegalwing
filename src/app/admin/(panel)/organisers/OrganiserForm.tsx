import type { Organiser } from "@prisma/client";
import { Area, Check, Field, Fieldset, Select } from "@/components/admin/fields";
import { ActionForm, ConfirmButton, SubmitButton } from "@/components/admin/forms";
import { saveOrganiser, deleteOrganiser } from "../../actions/organisers";
import { ADMIN_DISTRICTS } from "@/lib/districts";

export default function OrganiserForm({ o }: { o?: Organiser | null }) {
  return (
    <ActionForm action={saveOrganiser}>
      <input type="hidden" name="id" value={o?.id ?? ""} />
      <div className="a-form-layout">
        <Fieldset legend="Record">
          <Field label="District" name="district" defaultValue={o?.district} required maxLength={120} hint="Stored in capitals, as in the source list." />
          <Field label="மாவட்டம் (Tamil, optional)" name="districtTa" defaultValue={o?.districtTa} lang="ta" maxLength={160} />
          <Field label="Organiser name" name="name" defaultValue={o?.name} required maxLength={160} />
          <Field label="Sl. No." name="serial" type="number" defaultValue={o?.serial ?? ""} />
          <Field label="Phone number(s)" name="phones" type="tel" defaultValue={o?.phones} maxLength={120} hint="Separate multiple numbers with commas." />
          <Select
            label="Region"
            name="region"
            defaultValue={o?.region}
            options={[
              { value: "TAMIL_NADU", label: "Tamil Nadu" },
              { value: "PUDUCHERRY", label: "Puducherry & Karaikal" },
            ]}
          />
          <Select
            label="District on the map"
            name="adminDistrict"
            defaultValue={o?.adminDistrict ?? ""}
            options={[{ value: "", label: "Work out from the unit name" }, ...ADMIN_DISTRICTS.map((d) => ({ value: d.key, label: `${d.en} · ${d.ta}` }))]}
            hint="The administrative district whose outline this unit is shown in."
          />
          <Area label="Internal notes" name="notes" defaultValue={o?.notes} rows={2} maxLength={500} hint="Not shown on the public site." />
        </Fieldset>
        <aside className="a-form-side">
          <section className="a-panel">
            <div className="a-panel__body a-stack">
              <Check name="showPhone" label="Publish phone number(s)" defaultChecked={o?.showPhone ?? false} hint="Only when approved for publication. Enables click-to-call." />
              <SubmitButton>Save record</SubmitButton>
            </div>
          </section>
          {o && (
            <ConfirmButton message={`Delete the record for ${o.district}? This cannot be undone.`} formAction={deleteOrganiser} name="id" value={o.id}>
              Delete record
            </ConfirmButton>
          )}
        </aside>
      </div>
    </ActionForm>
  );
}
