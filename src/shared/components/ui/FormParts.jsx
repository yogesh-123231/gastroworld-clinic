export function FormStatus({ status, showLoading = false }) {
  if (status.state === 'loading') return showLoading ? <p role="status" className="text-head">{status.message}</p> : null;
  if (!status.message) return null;
  return <p role="status" className={status.state === 'ok' ? 'text-green-700' : 'text-brand'}>{status.message}</p>;
}

// Hidden field that only bots fill in.
export function Honeypot() {
  return <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />;
}
