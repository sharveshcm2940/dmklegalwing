import type { NewsArticle } from "@prisma/client";
import { NEWS_CATEGORIES } from "@/lib/taxonomy";
import { toDateTimeInput } from "@/lib/admin-form";
import { Area, Check, Field, Fieldset, Select, StatusBadge } from "@/components/admin/fields";
import { ActionForm, ConfirmButton, ImageInput, SubmitButton } from "@/components/admin/forms";
import { saveNews, deleteNews } from "../../actions/news";

const BODY_HINT = "Blank line = new paragraph. ## Heading, > quote, - list item, **bold**, *italic*, [link](https://…)";

export default function NewsForm({ a }: { a?: NewsArticle | null }) {
  const live = a?.status === "PUBLISHED";
  const scheduled = live && a?.publishedAt && a.publishedAt > new Date();
  return (
    <ActionForm action={saveNews} encType>
      <input type="hidden" name="id" value={a?.id ?? ""} />
      <div className="a-form-layout">
        <div>
          <Fieldset legend="English">
            <Field label="Headline" name="title" defaultValue={a?.title} required maxLength={220} span />
            <Area label="Short description" name="excerpt" defaultValue={a?.excerpt} required rows={3} maxLength={600} hint="Shown under the headline and in listings." />
            <Area label="Article" name="body" defaultValue={a?.body} required rows={16} hint={BODY_HINT} />
          </Fieldset>
          <Fieldset legend="தமிழ் (Tamil)" description="Optional. When empty, the English text is shown to Tamil readers.">
            <Field label="தலைப்பு" name="titleTa" defaultValue={a?.titleTa} lang="ta" maxLength={300} span />
            <Area label="சுருக்கம்" name="excerptTa" defaultValue={a?.excerptTa} rows={3} lang="ta" maxLength={1000} />
            <Area label="கட்டுரை" name="bodyTa" defaultValue={a?.bodyTa} rows={12} lang="ta" />
          </Fieldset>
        </div>
        <aside className="a-form-side">
          <section className="a-panel">
            <div className="a-panel__head">
              <h2>Publishing</h2>
              {a && <StatusBadge status={a.status} publishedAt={a.publishedAt} />}
            </div>
            <div className="a-panel__body a-stack">
              <Select label="Category" name="category" defaultValue={a?.category} options={NEWS_CATEGORIES.map((c) => ({ value: c.key, label: c.en }))} />
              <Field
                label="Publication date and time (IST)"
                name="publishedAt"
                type="datetime-local"
                defaultValue={toDateTimeInput(a?.publishedAt)}
                hint="Leave empty to publish immediately. Choose a future time and press Schedule to publish later."
              />
              <Check name="featured" label="Feature on the news page" defaultChecked={a?.featured} />
              <div className="a-actions">
                {live ? (
                  <>
                    <SubmitButton name="intent" value="save">
                      Update
                    </SubmitButton>
                    <SubmitButton name="intent" value="unpublish" variant="secondary">
                      {scheduled ? "Cancel schedule" : "Unpublish"}
                    </SubmitButton>
                  </>
                ) : (
                  <>
                    <SubmitButton name="intent" value="publish">
                      Publish now
                    </SubmitButton>
                    <SubmitButton name="intent" value="schedule" variant="secondary">
                      Schedule
                    </SubmitButton>
                    <SubmitButton name="intent" value="draft" variant="ghost">
                      Save draft
                    </SubmitButton>
                  </>
                )}
              </div>
              {live && !scheduled && (
                <a href={`/news/${a!.slug}`} target="_blank" className="a-btn a-btn--ghost a-btn--sm">
                  View on website ↗
                </a>
              )}
            </div>
          </section>
          <section className="a-panel">
            <div className="a-panel__head">
              <h2>Featured photograph</h2>
            </div>
            <div className="a-panel__body a-stack">
              <ImageInput name="cover" label="Image" current={a?.coverImage} />
              <Field label="Caption / alt text" name="coverAlt" defaultValue={a?.coverAlt} maxLength={300} />
              {a?.coverImage && <Check name="removeCover" label="Remove photograph" />}
            </div>
          </section>
          {a && (
            <ConfirmButton message={`Delete “${a.title}”? This cannot be undone.`} formAction={deleteNews} name="id" value={a.id}>
              Delete article
            </ConfirmButton>
          )}
        </aside>
      </div>
    </ActionForm>
  );
}
