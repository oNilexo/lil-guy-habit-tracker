import { useState } from "react";
import ImportCalendar from "./ImportCalendar";
import { CalendarIcon, CheckIcon, CoinIcon, FoodIcon, PlusIcon } from "./icons";
import { dueLabel } from "../game/dates";
import { rewardFor } from "../game/rules";

const SIZE_LABEL = { SMALL: "Small", MEDIUM: "Medium", LARGE: "Large" };

function Reward({ size, bonus }) {
  const r = rewardFor(size, bonus);
  return (
    <span className={bonus ? "reward bonus" : "reward"} title={bonus ? "Focus bonus active" : "Reward"}>
      <CoinIcon size={15} />
      {r.coins}
      {r.food > 0 && (
        <>
          <FoodIcon size={15} />
          {r.food}
        </>
      )}
    </span>
  );
}

export default function TaskPanel({ state, today, actions }) {
  const { tasks, goals, pet } = state;
  const [openForm, setOpenForm] = useState(null); // null, "task" or "import": one form at a time
  const toggle = (form) => setOpenForm((current) => (current === form ? null : form));
  const [title, setTitle] = useState("");
  const [size, setSize] = useState("SMALL");
  const [dueDate, setDueDate] = useState("");
  const [goalId, setGoalId] = useState("");

  const open = tasks.filter((t) => !t.completedAt).sort((a, b) => (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999"));
  const finished = tasks.filter((t) => t.completedAt);
  const goalTitle = (id) => goals.find((g) => g.id === id)?.title;

  const submit = async (e) => {
    e.preventDefault();
    const ok = await actions.addTask({
      title,
      size,
      dueDate: dueDate || today,
      goalId: goalId ? Number(goalId) : null,
    });
    if (ok) {
      setTitle("");
      setDueDate("");
      setOpenForm(null);
    }
  };

  return (
    <section className="card task-panel">
      <div className="card-head">
        <h2>Quests</h2>
        <div className="card-actions">
          <button className="btn btn-small btn-ghost" onClick={() => toggle("import")} aria-expanded={openForm === "import"}>
            <CalendarIcon size={14} /> {openForm === "import" ? "Close" : "Import"}
          </button>
          <button className="btn btn-small btn-pink" onClick={() => toggle("task")} aria-expanded={openForm === "task"}>
            <PlusIcon size={14} /> {openForm === "task" ? "Close" : "New task"}
          </button>
        </div>
      </div>

      {openForm === "import" && <ImportCalendar onImport={actions.importCalendar} onDone={() => setOpenForm(null)} />}

      {openForm === "task" && (
        <form className="task-form" onSubmit={submit}>
          <input autoFocus placeholder="What do you need to do?" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
          <div className="form-row">
            <label>
              Size
              <select value={size} onChange={(e) => setSize(e.target.value)}>
                <option value="SMALL">Small</option>
                <option value="MEDIUM">Medium</option>
                <option value="LARGE">Large</option>
              </select>
            </label>
            <label>
              Due
              <input type="date" value={dueDate || today} onChange={(e) => setDueDate(e.target.value)} />
            </label>
          </div>
          <label>
            Goal
            <select value={goalId} onChange={(e) => setGoalId(e.target.value)}>
              <option value="">No goal</option>
              {goals.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.title}
                </option>
              ))}
            </select>
          </label>
          <button className="btn btn-mint" type="submit">
            Add task
          </button>
        </form>
      )}

      <ul className="tasks">
        {open.map((t) => {
          const label = dueLabel(t.dueDate, today);
          return (
            <li key={t.id} className="task">
              <button className="check" onClick={() => actions.complete(t.id)} aria-label={`Complete ${t.title}`}>
                <CheckIcon size={18} />
              </button>
              <div className="task-main">
                <div className="task-title">{t.title}</div>
                <div className="task-meta">
                  <span className={`chip size-${t.size.toLowerCase()}`}>{SIZE_LABEL[t.size]}</span>
                  <span className={label === "Overdue" ? "due late" : "due"}>{label}</span>
                  {t.source === "CANVAS" && <span className="chip canvas">Canvas</span>}
                  {t.source === "CALENDAR" && <span className="chip calendar">Calendar</span>}
                </div>
                {t.goalId != null && <div className="task-goal">{goalTitle(t.goalId)}</div>}
              </div>
              <Reward size={t.size} bonus={pet.working} />
            </li>
          );
        })}
        {open.length === 0 && <li className="empty">All done! Lil Guy is proud of you.</li>}
      </ul>

      {finished.length > 0 && (
        <details className="done-list">
          <summary>Completed ({finished.length})</summary>
          <ul>
            {finished.map((t) => (
              <li key={t.id}>{t.title}</li>
            ))}
          </ul>
        </details>
      )}

      {goals.length > 0 && (
        <div className="goals">
          <h3>Goals</h3>
          {goals.map((g) => (
            <div key={g.id} className="goal">
              <div className="goal-top">
                <span>{g.title}</span>
                <span>
                  {g.completed}/{g.total}
                </span>
              </div>
              <div className="goal-bar">
                <div style={{ width: `${g.total ? (g.completed / g.total) * 100 : 0}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
