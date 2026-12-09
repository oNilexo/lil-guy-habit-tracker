import { useState } from "react";
import Stage from "../components/Stage";
import TaskPanel from "../components/TaskPanel";
import { ClockIcon, CoinIcon, FastForwardIcon, FoodIcon, ResetIcon } from "../components/icons";
import { MAX_FULLNESS } from "../game/rules";

const MOOD = {
  HAPPY: "is feeling great!",
  HUNGRY: "is getting hungry...",
  SICK: "is sick! Feed him quick!",
};

function formatTime(ms) {
  const total = Math.ceil(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export default function Home({ state, items, now, today, actions }) {
  const { pet, wallet, workSession } = state;
  const [munch, setMunch] = useState(0);

  const feed = async () => {
    if (await actions.feed()) setMunch((m) => m + 1);
  };
  const reset = () => {
    if (window.confirm("Start over? This erases your progress.")) actions.reset();
  };

  const full = pet.fullness >= MAX_FULLNESS;
  const timeLeft = workSession ? Math.max(0, Date.parse(workSession.endsAt) - now) : 0;

  return (
    <div className="home">
      <TaskPanel state={state} today={today} actions={actions} />

      <main className="center">
        <Stage pet={pet} items={items} munch={munch}>
          <span className={`stage-chip status-${pet.status.toLowerCase()}`}>{pet.status}</span>
          {workSession && (
            <span className="stage-chip focus">
              <ClockIcon size={16} /> Focus {formatTime(timeLeft)}
            </span>
          )}
        </Stage>

        <div className="card pet-card">
          <h1 className="pet-name">
            {pet.name} <small>{MOOD[pet.status]}</small>
          </h1>
          <div className={`meter ${pet.status.toLowerCase()}`} role="progressbar" aria-valuenow={pet.fullness} aria-valuemin={0} aria-valuemax={100} aria-label="Fullness">
            <div className="meter-fill" style={{ width: `${pet.fullness}%` }} />
            <span>Fullness {pet.fullness}%</span>
          </div>
          <button className="btn btn-mint btn-big" onClick={feed} disabled={wallet.food < 1 || full}>
            <FoodIcon size={22} />
            {full ? "Totally full!" : wallet.food < 1 ? "No food left" : `Feed (${wallet.food} left)`}
          </button>
          {wallet.food < 1 && !full && <p className="hint">Finish tasks to earn food!</p>}
        </div>
      </main>

      <aside className="side">
        <section className="card">
          <h2>Focus time</h2>
          {workSession ? (
            <>
              <div className="big-timer">{formatTime(timeLeft)}</div>
              <p className="hint">Tasks you finish now give 1.5x rewards.</p>
              <button className="btn btn-ghost btn-small" onClick={actions.endSession}>
                End session
              </button>
            </>
          ) : (
            <>
              <p className="hint">Start a 25 minute work session. Tasks finished during it give 1.5x rewards.</p>
              <button className="btn" onClick={actions.startSession}>
                <ClockIcon size={18} /> Start focus
              </button>
            </>
          )}
        </section>

        <section className="card">
          <h2>Task rewards</h2>
          <table className="rewards">
            <tbody>
              {[
                ["Small", "1", "0"],
                ["Medium", "2", "5"],
                ["Large", "3", "10"],
              ].map(([name, coins, food]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>
                    <CoinIcon size={14} /> {coins}
                  </td>
                  <td>
                    <FoodIcon size={14} /> {food}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="card demo">
          <h2>Demo controls</h2>
          <p className="hint">Lil Guy gets hungry slowly (4% an hour). Skip time to see it happen.</p>
          <div className="row">
            {[6, 12, 24].map((h) => (
              <button key={h} className="btn btn-ghost btn-small" onClick={() => actions.skipTime(h)}>
                <FastForwardIcon size={14} /> {h}h
              </button>
            ))}
          </div>
          <button className="btn btn-ghost btn-small" onClick={reset}>
            <ResetIcon size={14} /> Reset game
          </button>
        </section>
      </aside>
    </div>
  );
}
