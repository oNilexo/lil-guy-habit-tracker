import { useState } from "react";

// Form for pasting an .ics link (Canvas, Google Calendar, ...). Shown inside the Quests
// panel; success and error messages appear as toasts, like every other action.
export default function ImportCalendar({ onImport, onDone }) {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const ok = await onImport(url.trim());
    setBusy(false);
    if (ok) {
      setUrl("");
      onDone();
    }
  };

  return (
    <form className="task-form" onSubmit={submit}>
      <label>
        Calendar link (.ics)
        <input
          autoFocus
          type="url"
          placeholder="https://… or webcal://…"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={busy}
        />
      </label>
      <p className="hint import-hint">Upcoming events become Medium tasks. Ones you already imported are skipped.</p>
      <button className="btn btn-mint" type="submit" disabled={busy || !url.trim()}>
        {busy ? "Importing…" : "Import tasks"}
      </button>
    </form>
  );
}
