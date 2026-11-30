export default function AdminLoading() {
  return (
    <div className="a-loading" role="status" aria-live="polite">
      <span className="a-loading__bar" aria-hidden="true" />
      <span>Loading…</span>
    </div>
  );
}
