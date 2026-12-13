export const Card = ({ title, children, className = '' }) => (
  <section className={`rounded-md border border-road/15 bg-white p-4 ${className}`}>
    {title && <h3 className="mb-3 text-sm font-semibold">{title}</h3>}
    {children}
  </section>
);
export const StatCard = ({ label, value, hint }) => (
  <div className="rounded-md border border-road/15 bg-white p-4 border-l-4 border-l-sign">
    <p className="text-sm text-road/70">{label}</p>
    <p className="mt-1 text-3xl font-semibold tabular-nums">{value ?? '—'}</p>
    {hint && <p className="mt-1 text-xs text-road/60">{hint}</p>}
  </div>
);
export const Loading = () => (
  <div className="flex items-center gap-2 p-6 text-sm text-road/70" role="status">
    <span className="size-4 animate-spin rounded-full border-2 border-road/20 border-t-sign" /> Loading from Oracle…
  </div>
);
export const ErrorBox = ({ message }) => (
  <div className="rounded-md border border-fatal/40 bg-fatal/5 p-4 text-sm text-fatal" role="alert">{message}</div>
);
export const Empty = ({ text = 'No records match these filters. Clear a filter to see more.' }) => (
  <div className="p-6 text-center text-sm text-road/60">{text}</div>
);
// Shows loading / error / empty states, then renders children(data)
export function Async({ state, children, isEmpty }) {
  if (state.loading) return <Loading />;
  if (state.error) return <ErrorBox message={state.error} />;
  const empty = isEmpty ? isEmpty(state.data) : !state.data || (Array.isArray(state.data) && !state.data.length);
  return empty ? <Empty /> : children(state.data);
}
export function Modal({ title, onClose, children, wide }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/50 p-4" onClick={onClose}>
      <div className={`mt-8 w-full ${wide ? 'max-w-5xl' : 'max-w-xl'} rounded-md bg-white p-5`} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={title}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} className="rounded px-2 py-1 text-sm hover:bg-paper" aria-label="Close">Close</button>
        </div>
        {children}
      </div>
    </div>
  );
}
export const Btn = ({ kind = 'plain', className = '', ...p }) => (
  <button {...p} className={`rounded px-3 py-1.5 text-sm font-medium disabled:opacity-50 ${
    kind === 'primary' ? 'bg-sign text-ink hover:brightness-95' : 'border border-road/25 bg-white hover:bg-paper'} ${className}`} />
);
export function ConfirmDialog({ title, message, onConfirm, onCancel, busy }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="mb-4 text-sm">{message}</p>
      <div className="flex justify-end gap-2">
        <Btn onClick={onCancel}>Cancel</Btn>
        <Btn kind="primary" onClick={onConfirm} disabled={busy}>{busy ? 'Working…' : 'Confirm'}</Btn>
      </div>
    </Modal>
  );
}
export function Pagination({ pagination, onPage }) {
  if (!pagination) return null;
  const { page, totalPages, total } = pagination;
  return (
    <div className="mt-3 flex items-center justify-between text-sm">
      <span className="text-road/70">{total.toLocaleString()} records</span>
      <div className="flex items-center gap-2">
        <Btn disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</Btn>
        <span>Page {page} of {Math.max(totalPages, 1)}</span>
        <Btn disabled={page >= totalPages} onClick={() => onPage(page + 1)}>Next</Btn>
      </div>
    </div>
  );
}
