import type { Resource } from "@prisma/client";
import { RESOURCE_CATEGORIES } from "@/lib/taxonomy";
import { fileSize } from "@/lib/format";
import { toDateInput } from "@/lib/admin-form";
import { Area, Field, Fieldset, Select, StatusBadge } from "@/components/admin/fields";
import { ActionForm, ConfirmButton, FileInput, SubmitButton } from "@/components/admin/forms";
import { saveResource, deleteResource } from "../../actions/resources";

export default function ResourceForm({ r }: { r?: Resource | null }) {
  return (
    <ActionForm action={saveResource} encType>
      <input type="hidden" name="id" value={r?.id ?? ""} />
      <div className="a-form-layout">
        <div>
          <Fieldset legend="Document">
            <div className="a-span">
              {r && (
                <p className="a-alert a-alert--info" style={{ marginBottom: "1rem" }}>
                  Current file:{" "}
                  <a href={r.fileUrl} target="_blank" rel="noopener">
                    {r.fileName}
                  </a>{" "}
                  ({fileSize(r.fileSize)}). Choose a new PDF below to replace it.
                </p>
              )}
              <FileInput name="file" label={r ? "Replace PDF" : "PDF file"} accept="application/pdf,.pdf" required={!r} hint="PDF only, up to 25 MB. The file is checked to confirm it is a genuine PDF." />
            </div>
            <Field label="Title" name="title" defaultValue={r?.title} required maxLength={250} span />
            <Area label="Description" name="description" defaultValue={r?.description} rows={3} maxLength={1500} />
            <Field label="தலைப்பு (Tamil title)" name="titleTa" defaultValue={r?.titleTa} lang="ta" maxLength={350} span />
            <Area label="விளக்கம் (Tamil description)" name="descriptionTa" defaultValue={r?.descriptionTa} rows={3} lang="ta" maxLength={2500} />
          </Fieldset>
        </div>
        <aside className="a-form-side">
          <section className="a-panel">
            <div className="a-panel__head">
              <h2>Publishing</h2>
              {r && <StatusBadge status={r.status} />}
            </div>
            <div className="a-panel__body a-stack">
              <Select label="Category" name="category" defaultValue={r?.category} options={RESOURCE_CATEGORIES.map((c) => ({ value: c.key, label: c.en }))} />
              <Field label="Publication date" name="publishedOn" type="date" defaultValue={toDateInput(r?.publishedOn ?? new Date())} />
              <div className="a-actions">
                {r?.status === "PUBLISHED" ? (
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
                    <SubmitButton name="intent" value="publish" pendingText="Uploading…">
                      Publish
                    </SubmitButton>
                    <SubmitButton name="intent" value="draft" variant="secondary" pendingText="Uploading…">
                      Save draft
                    </SubmitButton>
                  </>
                )}
              </div>
            </div>
          </section>
          {r && (
            <ConfirmButton message={`Delete “${r.title}” and its PDF? This cannot be undone.`} formAction={deleteResource} name="id" value={r.id}>
              Delete document
            </ConfirmButton>
          )}
        </aside>
      </div>
    </ActionForm>
  );
}
