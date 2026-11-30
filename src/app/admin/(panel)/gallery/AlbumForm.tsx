import type { GalleryAlbum, GalleryPhoto } from "@prisma/client";
import { GALLERY_CATEGORIES } from "@/lib/taxonomy";
import { toDateInput } from "@/lib/admin-form";
import { Area, Field, Fieldset, Select, StatusBadge } from "@/components/admin/fields";
import { ActionForm, ConfirmButton, ImageInput, SubmitButton } from "@/components/admin/forms";
import { saveAlbum, deleteAlbum, deletePhoto } from "../../actions/gallery";

export default function AlbumForm({ a }: { a?: (GalleryAlbum & { photos: GalleryPhoto[] }) | null }) {
  return (
    <ActionForm action={saveAlbum} encType>
      <input type="hidden" name="id" value={a?.id ?? ""} />
      <div className="a-form-layout">
        <div>
          <Fieldset legend="Album">
            <Field label="Title" name="title" defaultValue={a?.title} required maxLength={200} span />
            <Field label="தலைப்பு (Tamil title)" name="titleTa" defaultValue={a?.titleTa} lang="ta" maxLength={300} span />
            <Area label="Description" name="description" defaultValue={a?.description} rows={3} maxLength={1500} />
          </Fieldset>
          <Fieldset legend={`Photographs${a ? ` (${a.photos.length})` : ""}`} description="Captions, order (lower numbers first) and visibility are saved with the album.">
            <div className="a-span">
              <ImageInput name="photos" label="Upload photographs" multiple hint="Select several files at once. JPEG, PNG or WebP, up to 10 MB each." />
            </div>
            {a && a.photos.length > 0 && (
              <div className="a-span a-photos">
                {a.photos.map((p) => (
                  <div key={p.id} className="a-photo" style={p.published ? undefined : { opacity: 0.6 }}>
                    <img src={p.url} alt="" />
                    <div className="a-photo__body">
                      <input className="a-input" name={`caption_${p.id}`} defaultValue={p.caption ?? ""} placeholder="Caption (English)" maxLength={300} aria-label="Caption" />
                      <input className="a-input" name={`captionTa_${p.id}`} defaultValue={p.captionTa ?? ""} placeholder="விளக்கம் (தமிழ்)" maxLength={400} lang="ta" aria-label="Tamil caption" />
                      <div className="a-photo__row">
                        <input className="a-input a-photo__order" type="number" name={`order_${p.id}`} defaultValue={p.sortOrder} aria-label="Order" />
                        <label className="a-check" style={{ fontSize: "0.82rem" }}>
                          <input type="checkbox" name={`pub_${p.id}`} defaultChecked={p.published} /> Visible
                        </label>
                      </div>
                      <ConfirmButton message="Delete this photograph permanently?" formAction={deletePhoto} name="photoId" value={p.id} small>
                        Delete
                      </ConfirmButton>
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
              <Select label="Category" name="category" defaultValue={a?.category} options={GALLERY_CATEGORIES.map((c) => ({ value: c.key, label: c.en }))} />
              <Field label="Event date" name="eventDate" type="date" defaultValue={toDateInput(a?.eventDate)} />
              <Field label="Display order" name="sortOrder" type="number" defaultValue={a?.sortOrder ?? 0} hint="Lower numbers appear first." />
              <div className="a-actions">
                {a?.status === "PUBLISHED" ? (
                  <>
                    <SubmitButton name="intent" value="save" pendingText="Uploading…">
                      Update
                    </SubmitButton>
                    <SubmitButton name="intent" value="unpublish" variant="secondary">
                      Unpublish
                    </SubmitButton>
                  </>
                ) : (
                  <>
                    <SubmitButton name="intent" value="publish" pendingText="Uploading…">
                      Publish
                    </SubmitButton>
                    <SubmitButton name="intent" value="draft" variant="secondary" pendingText="Uploading…">
                      Save draft
                    </SubmitButton>
                  </>
                )}
              </div>
              {a?.status === "PUBLISHED" && (
                <a href={`/gallery/${a.slug}`} target="_blank" className="a-btn a-btn--ghost a-btn--sm">
                  View on website ↗
                </a>
              )}
            </div>
          </section>
          {a && (
            <ConfirmButton message={`Delete the album “${a.title}” and all ${a.photos.length} photographs? This cannot be undone.`} formAction={deleteAlbum} name="id" value={a.id}>
              Delete album
            </ConfirmButton>
          )}
        </aside>
      </div>
    </ActionForm>
  );
}
