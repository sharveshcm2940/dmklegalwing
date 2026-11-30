// Server-safe field primitives for admin forms.

export function Field({
  label,
  name,
  defaultValue,
  type = "text",
  required,
  maxLength = 300,
  hint,
  lang,
  placeholder,
  span,
  autoComplete,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
  maxLength?: number;
  hint?: string;
  lang?: string;
  placeholder?: string;
  span?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className={`a-field${span ? " a-span" : ""}`}>
      <span className="a-label">
        {label}
        {required && <b aria-hidden="true"> *</b>}
      </span>
      <input
        className="a-input"
        type={type}
        name={name}
        defaultValue={defaultValue ?? ""}
        required={required}
        maxLength={type === "text" || type === "email" || type === "url" || type === "tel" ? maxLength : undefined}
        lang={lang}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      {hint && <span className="a-hint">{hint}</span>}
    </label>
  );
}

export function Area({
  label,
  name,
  defaultValue,
  required,
  rows = 4,
  maxLength = 20000,
  hint,
  lang,
  span = true,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  required?: boolean;
  rows?: number;
  maxLength?: number;
  hint?: string;
  lang?: string;
  span?: boolean;
}) {
  return (
    <label className={`a-field${span ? " a-span" : ""}`}>
      <span className="a-label">
        {label}
        {required && <b aria-hidden="true"> *</b>}
      </span>
      <textarea className="a-input a-textarea" name={name} defaultValue={defaultValue ?? ""} required={required} rows={rows} maxLength={maxLength} lang={lang} />
      {hint && <span className="a-hint">{hint}</span>}
    </label>
  );
}

export function Select({
  label,
  name,
  defaultValue,
  options,
  required,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  options: { value: string; label: string }[];
  required?: boolean;
  hint?: string;
}) {
  return (
    <label className="a-field">
      <span className="a-label">{label}</span>
      <select className="a-input" name={name} defaultValue={defaultValue ?? options[0]?.value} required={required}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hint && <span className="a-hint">{hint}</span>}
    </label>
  );
}

export function Check({ label, name, defaultChecked, hint }: { label: string; name: string; defaultChecked?: boolean; hint?: string }) {
  return (
    <label className="a-check">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} />
      <span>
        {label}
        {hint && <span className="a-hint">{hint}</span>}
      </span>
    </label>
  );
}

export function Fieldset({ legend, children, description }: { legend: string; children: React.ReactNode; description?: string }) {
  return (
    <fieldset className="a-fieldset">
      <legend>{legend}</legend>
      {description && <p className="a-fieldset__desc">{description}</p>}
      <div className="a-grid">{children}</div>
    </fieldset>
  );
}

export function StatusBadge({ status, publishedAt }: { status: string; publishedAt?: Date | null }) {
  const scheduled = status === "PUBLISHED" && publishedAt && publishedAt > new Date();
  const label = scheduled ? "Scheduled" : status === "PUBLISHED" ? "Published" : "Draft";
  return <span className={`a-badge a-badge--${label.toLowerCase()}`}>{label}</span>;
}

export function PageTitle({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <header className="a-pagehead">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actions && <div className="a-pagehead__actions">{actions}</div>}
    </header>
  );
}
