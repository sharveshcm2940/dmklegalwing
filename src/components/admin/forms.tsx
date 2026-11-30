"use client";

import { createContext, startTransition, useActionState, useContext, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/lib/admin-form";

type Action = (prev: FormState, fd: FormData) => Promise<FormState>;

const PendingContext = createContext<boolean | null>(null);

/**
 * A form bound to a server action that reports validation errors inline.
 * It submits through its own handler rather than <form action>, so that React does not
 * reset the fields after a failed submission (an error never wipes what was typed), and
 * so the clicked button's name/value is always included.
 */
export function ActionForm({
  action,
  children,
  className = "",
  encType,
}: {
  action: Action;
  children: React.ReactNode;
  className?: string;
  encType?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const ref = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.error) ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (state.ok) formRef.current?.reset();
  }, [state]);
  return (
    <form
      ref={formRef}
      className={className}
      {...(encType ? { encType: "multipart/form-data" } : {})}
      onSubmit={(e) => {
        const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
        // Buttons with their own server action (e.g. delete) are handled by React directly.
        if (submitter?.dataset.ownAction) return;
        e.preventDefault();
        if (pending) return;
        const fd = new FormData(e.currentTarget, submitter ?? undefined);
        startTransition(() => formAction(fd));
      }}
    >
      {/* Pressing Enter in a field submits through this neutral button: it never publishes or deletes. */}
      <button type="submit" style={{ display: "none" }} tabIndex={-1} aria-hidden="true" />
      <div ref={ref}>
        {state.error && (
          <p className="a-alert a-alert--error" role="alert">
            {state.error}
          </p>
        )}
        {state.ok && (
          <p className="a-alert a-alert--ok" role="status">
            {state.ok}
          </p>
        )}
      </div>
      <PendingContext.Provider value={pending}>{children}</PendingContext.Provider>
    </form>
  );
}

export function SubmitButton({
  children,
  name,
  value,
  variant = "primary",
  pendingText = "Saving…",
}: {
  children: React.ReactNode;
  name?: string;
  value?: string;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  pendingText?: string;
}) {
  const status = useFormStatus();
  const ctx = useContext(PendingContext);
  const pending = ctx ?? status.pending;
  return (
    <button
      type="submit"
      name={name}
      value={value}
      className={`a-btn a-btn--${variant}`}
      disabled={pending}
      onClick={(e) => {
        // Outside an ActionForm, fall back to a hidden field (see recordSubmitter).
        if (ctx === null) recordSubmitter(e.currentTarget, name, value);
      }}
    >
      {pending ? pendingText : children}
    </button>
  );
}

/**
 * Copies a button's name/value into a hidden field of its form before submission.
 * The submitter's own name/value is not reliably included when a form posts to a
 * server action, and this also means pressing Enter in a text field never implies
 * "publish" or "delete".
 */
function recordSubmitter(button: HTMLButtonElement, name?: string, value?: string) {
  if (!name) return;
  const form = button.form;
  if (!form) return;
  form.querySelectorAll<HTMLInputElement>("input[data-submit-field]").forEach((el) => el.remove());
  const hidden = document.createElement("input");
  hidden.type = "hidden";
  hidden.name = name;
  hidden.value = value ?? "";
  hidden.dataset.submitField = name;
  form.prepend(hidden);
}

/** A submit button carrying a name/value (e.g. op=archive) for plain server-action forms. */
export function ValueButton({
  children,
  name,
  value,
  className = "a-btn a-btn--secondary a-btn--sm",
}: {
  children: React.ReactNode;
  name: string;
  value: string;
  className?: string;
}) {
  return (
    <button type="submit" className={className} onClick={(e) => recordSubmitter(e.currentTarget, name, value)}>
      {children}
    </button>
  );
}

/** Submit button that asks for confirmation. Use with formAction for destructive operations. */
export function ConfirmButton({
  children,
  message,
  formAction,
  name,
  value,
  variant = "danger",
  small,
}: {
  children: React.ReactNode;
  message: string;
  formAction?: (fd: FormData) => void | Promise<void>;
  name?: string;
  value?: string;
  variant?: "danger" | "secondary" | "ghost";
  small?: boolean;
}) {
  return (
    <button
      type="submit"
      className={`a-btn a-btn--${variant}${small ? " a-btn--sm" : ""}`}
      formAction={formAction}
      data-own-action={formAction ? "1" : undefined}
      formNoValidate
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
        else recordSubmitter(e.currentTarget, name, value);
      }}
    >
      {children}
    </button>
  );
}

export function ImageInput({
  name,
  label,
  current,
  multiple,
  hint,
  accept = "image/jpeg,image/png,image/webp",
}: {
  name: string;
  label: string;
  current?: string | null;
  multiple?: boolean;
  hint?: string;
  accept?: string;
}) {
  const [previews, setPreviews] = useState<string[]>([]);
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p)), [previews]);
  const shown = previews.length ? previews : current ? [current] : [];
  return (
    <div className="a-field">
      <span className="a-label">{label}</span>
      {shown.length > 0 && (
        <div className="a-previews">
          {shown.map((src) => (
            <img key={src} src={src} alt="" />
          ))}
        </div>
      )}
      <input
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        className="a-file"
        onChange={(e) => setPreviews(Array.from(e.target.files ?? []).map((f) => URL.createObjectURL(f)))}
      />
      {hint && <span className="a-hint">{hint}</span>}
    </div>
  );
}

export function FileInput({ name, label, hint, accept, required }: { name: string; label: string; hint?: string; accept: string; required?: boolean }) {
  const [file, setFile] = useState<string>("");
  return (
    <div className="a-field">
      <span className="a-label">{label}</span>
      <input type="file" name={name} accept={accept} className="a-file" required={required} onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")} />
      {file && <span className="a-hint">Selected: {file}</span>}
      {hint && <span className="a-hint">{hint}</span>}
    </div>
  );
}

export function Flash({ message }: { message?: string }) {
  const [show, setShow] = useState(!!message);
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setShow(false), 4500);
    // tidy the URL so a refresh does not repeat the notice
    const url = new URL(window.location.href);
    url.searchParams.delete("saved");
    url.searchParams.delete("msg");
    window.history.replaceState(null, "", url.toString());
    return () => clearTimeout(t);
  }, [message]);
  if (!message || !show) return null;
  return (
    <div className="a-toast" role="status">
      {message}
    </div>
  );
}
