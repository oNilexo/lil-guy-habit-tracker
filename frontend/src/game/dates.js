// Small date helpers. Due dates are plain "YYYY-MM-DD" strings.

const pad = (n) => String(n).padStart(2, "0");

export function toDateString(ms) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function addDays(ms, days) {
  const d = new Date(ms);
  d.setDate(d.getDate() + days);
  return d.getTime();
}

// "Overdue", "Today", "Tomorrow", or something like "Dec 5".
export function dueLabel(dueDate, today) {
  if (!dueDate) return "No due date";
  if (dueDate < today) return "Overdue";
  if (dueDate === today) return "Today";
  const [y, m, d] = today.split("-").map(Number);
  if (dueDate === toDateString(new Date(y, m - 1, d + 1).getTime())) return "Tomorrow";
  const [dy, dm, dd] = dueDate.split("-").map(Number);
  return new Date(dy, dm - 1, dd).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
