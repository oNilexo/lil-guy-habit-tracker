// The app's "backend". For now it runs in the browser and saves to localStorage,
// so progress survives a refresh. It follows the same data shapes as the Java
// backend's GET /state (see mock/state.json), so later each function here can
// be swapped for a fetch("http://localhost:7070/...") call without touching the screens.

import catalog from "./mock/items.json";
import { addDays, toDateString } from "./game/dates";
import { currFullness, feedPet, isFull, petStatus, rewardFor, HOUR_MS } from "./game/rules";

const SAVE_KEY = "lilguy.save.v1";
const SESSION_MINUTES = 25;
const TASK_SIZES = ["SMALL", "MEDIUM", "LARGE"];

export class GameError extends Error {}

// ---------- Starting data (matches SeedData.java) ----------

function seed() {
  const now = Date.now();
  const due = (days) => toDateString(addDays(now, days));
  return {
    pet: { name: "Lil Guy", fullness: 72, updatedAt: now },
    wallet: { coins: 15, food: 3 },
    goals: [
      { id: 1, title: "Finish fall quarter" },
      { id: 2, title: "Build healthy habits" },
    ],
    tasks: [
      { id: 1, title: "Read chapter 5", dueDate: due(2), size: "MEDIUM", source: "CANVAS", goalId: 1, completedAt: null },
      { id: 2, title: "Problem set 4", dueDate: due(4), size: "LARGE", source: "CANVAS", goalId: 1, completedAt: null },
      { id: 3, title: "Go for a 20-minute walk", dueDate: due(0), size: "SMALL", source: "MANUAL", goalId: 2, completedAt: null },
      { id: 4, title: "Clean my desk", dueDate: due(-1), size: "SMALL", source: "MANUAL", goalId: 2, completedAt: now - 20 * HOUR_MS },
    ],
    nextTaskId: 5,
    owned: ["party-hat"],
    equipped: ["party-hat"],
    workSession: null, // { startedAt, endsAt } in ms
    skippedMs: 0, // time skipped with the demo buttons
  };
}

// ---------- Saving and loading ----------

let game = null;

function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Corrupt or blocked storage: fall through to a fresh game.
  }
  return seed();
}

function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(game));
  } catch {
    // Storage full or blocked: the game still works, it just won't be remembered.
  }
}

function current() {
  if (!game) game = load();
  return game;
}

const nowMs = () => Date.now() + current().skippedMs;

function isWorking(now) {
  const ws = current().workSession;
  return ws !== null && now >= ws.startedAt && now < ws.endsAt;
}

// ---------- Snapshot (what the screens read) ----------

const iso = (ms) => (ms == null ? null : new Date(ms).toISOString());

export function snapshot() {
  const g = current();
  const now = nowMs();
  const fullness = currFullness(g.pet, now);
  const working = isWorking(now);

  const goals = g.goals.map((goal) => {
    const mine = g.tasks.filter((t) => t.goalId === goal.id);
    return {
      id: goal.id,
      title: goal.title,
      completed: mine.filter((t) => t.completedAt).length,
      total: mine.length,
    };
  });

  return {
    now,
    today: toDateString(now),
    state: {
      pet: {
        name: g.pet.name,
        fullness: Math.round(fullness),
        status: petStatus(fullness),
        working,
        equipped: [...g.equipped],
      },
      wallet: { ...g.wallet },
      tasks: g.tasks.map((t) => ({ ...t, completedAt: iso(t.completedAt) })),
      goals,
      workSession: working ? { startedAt: iso(g.workSession.startedAt), endsAt: iso(g.workSession.endsAt) } : null,
    },
    items: catalog.map((item) => ({
      id: item.id,
      name: item.name,
      slot: item.slot,
      price: item.price,
      owned: g.owned.includes(item.id),
      equipped: g.equipped.includes(item.id),
    })),
  };
}

// Every action saves, then returns a fresh snapshot (plus a message to show).
function done(message) {
  save();
  return { ...snapshot(), message };
}

export const getSnapshot = async () => snapshot();

// ---------- Actions ----------

export async function completeTask(id) {
  const g = current();
  const now = nowMs();
  const task = g.tasks.find((t) => t.id === id);
  if (!task) throw new GameError("That task doesn't exist.");
  if (task.completedAt) throw new GameError("That task is already done.");

  const bonus = isWorking(now);
  const reward = rewardFor(task.size, bonus);
  task.completedAt = now;
  g.wallet.coins += reward.coins;
  g.wallet.food += reward.food;

  const food = reward.food > 0 ? ` and ${reward.food} food` : "";
  return done(`Task complete! +${reward.coins} coins${food}${bonus ? " (focus bonus!)" : ""}`);
}

export async function addTask({ title, size, dueDate, goalId }) {
  const g = current();
  const clean = (title ?? "").trim();
  if (!clean) throw new GameError("Give the task a name first.");
  if (!TASK_SIZES.includes(size)) throw new GameError("Pick a task size.");
  if (goalId != null && !g.goals.some((goal) => goal.id === goalId)) throw new GameError("That goal doesn't exist.");

  const id = g.nextTaskId++;
  g.tasks.push({
    id,
    title: clean,
    dueDate: dueDate || toDateString(nowMs()),
    size,
    source: "MANUAL",
    goalId: goalId ?? null,
    completedAt: null,
  });
  return done("Task added!");
}

// The Java backend downloads the .ics file (browsers can't, because of CORS) and sends
// back its events; the game here decides which ones become tasks.
async function fetchCalendarEvents(url) {
  let res;
  try {
    res = await fetch("/api/calendar/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
  } catch {
    throw new GameError("Couldn't reach the backend. Is it running on port 7070?");
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new GameError(body?.error ?? "Couldn't reach the backend. Is it running on port 7070?");
  }
  return body; // [{ uid, title, dueDate: "YYYY-MM-DD" }]
}

export async function importCalendar(url) {
  const events = await fetchCalendarEvents(url);
  const g = current();
  g.importedUids ??= []; // saves from before this feature don't have it
  const today = toDateString(nowMs());

  let added = 0;
  for (const event of events) {
    if (event.dueDate < today) continue; // don't import last month's homework
    if (g.importedUids.includes(event.uid)) continue; // already imported (even if deleted since)
    g.importedUids.push(event.uid);
    g.tasks.push({
      id: g.nextTaskId++,
      title: event.title,
      dueDate: event.dueDate,
      size: "MEDIUM",
      source: "CALENDAR",
      goalId: null,
      completedAt: null,
    });
    added++;
  }

  if (added === 0) return done("No new upcoming events to import.");
  return done(`Imported ${added} ${added === 1 ? "task" : "tasks"} from your calendar!`);
}

export async function feed() {
  const g = current();
  const now = nowMs();
  if (g.wallet.food < 1) throw new GameError("No food left. Finish tasks to earn more!");
  if (isFull(g.pet, now)) throw new GameError(`${g.pet.name} is already full!`);

  g.pet = feedPet(g.pet, now);
  g.wallet.food -= 1;
  return done(`Yum! ${g.pet.name} ate happily.`);
}

export async function buy(id) {
  const g = current();
  const item = catalog.find((i) => i.id === id);
  if (!item) throw new GameError("That item doesn't exist.");
  if (g.owned.includes(id)) throw new GameError("You already own that.");
  if (g.wallet.coins < item.price) throw new GameError(`You need ${item.price - g.wallet.coins} more coins.`);

  g.wallet.coins -= item.price;
  g.owned.push(id);
  return done(`Bought ${item.name}!`);
}

// Clothes can be mixed and matched; only one background at a time.
export async function equip(id) {
  const g = current();
  const item = catalog.find((i) => i.id === id);
  if (!item || !g.owned.includes(id)) throw new GameError("You don't own that yet.");

  if (g.equipped.includes(id)) {
    g.equipped = g.equipped.filter((x) => x !== id);
    return done(`Took off ${item.name}.`);
  }
  if (item.slot === "BACKGROUND") {
    const others = catalog.filter((i) => i.slot === "BACKGROUND").map((i) => i.id);
    g.equipped = g.equipped.filter((x) => !others.includes(x));
  }
  g.equipped.push(id);
  return done(`Equipped ${item.name}!`);
}

export async function startWorkSession(minutes = SESSION_MINUTES) {
  const now = nowMs();
  if (isWorking(now)) throw new GameError("You're already in a work session.");
  current().workSession = { startedAt: now, endsAt: now + minutes * 60000 };
  return done(`Work session started! Tasks give 1.5x rewards for ${minutes} minutes.`);
}

export async function endWorkSession() {
  current().workSession = null;
  return done("Work session ended.");
}

// Demo helper (like GameClock.advance in the backend): jump forward in time.
export async function skipTime(hours) {
  current().skippedMs += hours * HOUR_MS;
  return done(`Skipped ahead ${hours} hours.`);
}

export async function resetGame() {
  game = seed();
  return done("Started a fresh game.");
}
