import type { Activity, ActivityImage } from "@prisma/client";
import { ACTIVITY_CATEGORIES } from "@/lib/taxonomy";
import { toDateInput } from "@/lib/admin-form";
import { Area, Check, Field, Fieldset, Select, StatusBadge } from "@/components/admin/fields";
import { ActionForm, ConfirmButton, ImageInput, SubmitButton } from "@/components/admin/forms";
import { saveActivity, deleteActivity, deleteActivityImage } from "../../actions/activities";

const BODY_HINT = "Blank line = new paragraph. ## Heading, > quote, - list item, **bold**, *italic*, [link](https://…)";

export default function ActivityForm({ a }: { a?: (Activity & { images: ActivityImage[] }) | null }) {
  return (
    <ActionForm action={saveActivity} encType>
      <input type="hidden" name="id" value={a?.id ?? ""} />
      <div className="a-form-layout">
        <div>
          <Fieldset legend="English">
            <Field label="Title" name="title" defaultValue={a?.title} required maxLength={200} span />
            <Area label="Summary" name="summary" defaultValue={a?.summary} required rows={3} maxLength={600} hint="Shown in listings and search results." />
            <Area label="Full description" name="body" defaultValue={a?.body} required rows={12} hint={BODY_HINT} />
            <Field label="Location" name="location" defaultValue={a?.location} maxLength={200} span />
          </Fieldset>
          <Fieldset legend="தமிழ் (Tamil)" description="Optional. When empty, the English text is shown to Tamil readers.">
            <Field label="தலைப்பு" name="titleTa" defaultValue={a?.titleTa} lang="ta" maxLength={300} span />
            <Area label="சுருக்கம்" name="summaryTa" defaultValue={a?.summaryTa} rows={3} lang="ta" maxLength={1000} />
            <Area label="விரிவான விவரம்" name="bodyTa" defaultValue={a?.bodyTa} rows={10} lang="ta" />
            <Field label="இடம்" name="locationTa" defaultValue={a?.locationTa} lang="ta" maxLength={300} span />
          </Fieldset>
          <Fieldset legend="Photographs">
            <div className="a-span">
              <ImageInput name="images" label="Add photographs" multiple hint="JPEG, PNG or WebP, up to 10 MB each. Images are resized and stripped of metadata." />
            </div>
            {a && a.images.length > 0 && (
              <div className="a-span a-photos">
                {a.images.map((img) => (
                  <div key={img.id} className="a-photo">
                    <img src={img.url} alt="" />
                    <div className="a-photo__body">
                      <input className="a-input" name={`caption_${img.id}`} defaultValue={img.caption ?? ""} placeholder="Caption" maxLength={300} aria-label="Caption" />
                      <div className="a-photo__row">
                        <input className="a-input a-photo__order" type="number" name={`order_${img.id}`} defaultValue={img.sortOrder} aria-label="Order" />
                        <ConfirmButton message="Remove this photograph?" formAction={deleteActivityImage} name="imageId" value={img.id} small>
                          Remove
                        </ConfirmButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Fieldset>
        </div>

        <aside className="a-form-side">
          <section className="a-panel">
            <div className="a-panel__head">
              <h2>Publishing</h2>
              {a && <StatusBadge status={a.status} />}
            </div>
            <div className="a-panel__body a-stack">
              <Field label="Activity date" name="date" type="date" defaultValue={toDateInput(a?.date)} required />
              <Select label="Category" name="category" defaultValue={a?.category} options={ACTIVITY_CATEGORIES.map((c) => ({ value: c.key, label: c.en }))} />
              <div className="a-actions">
                {a?.status === "PUBLISHED" ? (
                  <>
                    <SubmitButton name="intent" value="save">
                      Update
                    </SubmitButton>
                    <SubmitButton name="intent" value="unpublish" variant="secondary">
                      Unpublish
                    </SubmitButton>
                  </>
                ) : (
                  <>
                    <SubmitButton name="intent" value="publish">
                      Publish
                    </SubmitButton>
                    <SubmitButton name="intent" value="draft" variant="secondary">
                      Save draft
                    </SubmitButton>
                  </>
                )}
              </div>
              {a?.status === "PUBLISHED" && (
                <a href={`/activities/${a.slug}`} target="_blank" className="a-btn a-btn--ghost a-btn--sm">
                  View on website ↗
                </a>
              )}
            </div>
          </section>
          <section className="a-panel">
            <div className="a-panel__head">
              <h2>Featured image</h2>
            </div>
            <div className="a-panel__body a-stack">
              <ImageInput name="cover" label="Image" current={a?.coverImage} />
              <Field label="Caption / alt text" name="coverAlt" defaultValue={a?.coverAlt} maxLength={300} />
              {a?.coverImage && <Check name="removeCover" label="Remove featured image" />}
            </div>
          </section>
          {a && (
            <ConfirmButton message={`Delete “${a.title}” and all its photographs? This cannot be undone.`} formAction={deleteActivity} name="id" value={a.id}>
              Delete activity
            </ConfirmButton>
          )}
        </aside>
      </div>
    </ActionForm>
  );
}
