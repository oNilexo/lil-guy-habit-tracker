import { useCallback, useEffect, useRef, useState } from "react";
import Home from "./screens/Home";
import Shop from "./screens/Shop";
import Inventory from "./screens/Inventory";
import Pet from "./components/Pet";
import { CoinIcon, FoodIcon, HomeIcon, InventoryIcon, ShopIcon } from "./components/icons";
import * as api from "./api";
import "./App.css";

const TABS = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "shop", label: "Shop", Icon: ShopIcon },
  { id: "inventory", label: "Inventory", Icon: InventoryIcon },
];

export default function App() {
  const [screen, setScreen] = useState("home");
  const [snap, setSnap] = useState(null);
  const [toasts, setToasts] = useState([]);
  const nextToast = useRef(0);

  // Refresh once a second so hunger and the focus timer keep moving.
  useEffect(() => {
    let alive = true;
    const refresh = () => api.getSnapshot().then((s) => alive && setSnap(s));
    refresh();
    const timer = setInterval(refresh, 1000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, []);

  const toast = useCallback((text, kind) => {
    const id = ++nextToast.current;
    setToasts((list) => [...list, { id, text, kind }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3000);
  }, []);

  // Runs an api action, shows its message, and tells the caller if it worked.
  const run = useCallback(
    async (action) => {
      try {
        const result = await action();
        setSnap(result);
        if (result.message) toast(result.message, "good");
        return true;
      } catch (err) {
        toast(err.message, "bad");
        return false;
      }
    },
    [toast],
  );

  if (!snap) return <p className="loading">Loading...</p>;

  const actions = {
    complete: (id) => run(() => api.completeTask(id)),
    addTask: (task) => run(() => api.addTask(task)),
    importCalendar: (url) => run(() => api.importCalendar(url)),
    feed: () => run(api.feed),
    buy: (id) => run(() => api.buy(id)),
    equip: (id) => run(() => api.equip(id)),
    startSession: () => run(() => api.startWorkSession()),
    endSession: () => run(api.endWorkSession),
    skipTime: (hours) => run(() => api.skipTime(hours)),
    reset: () => run(api.resetGame),
  };

  const props = { ...snap, actions, goTo: setScreen };
  const { wallet } = snap.state;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-pet">
            <Pet />
          </div>
          <span>Lil Guy</span>
        </div>
        <nav className="nav">
          {TABS.map(({ id, label, Icon }) => (
            <button key={id} className={screen === id ? "tab active" : "tab"} onClick={() => setScreen(id)}>
              <Icon size={20} /> <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="pills">
          <div className="pill" title="Coins">
            <CoinIcon size={20} /> {wallet.coins}
          </div>
          <div className="pill" title="Food">
            <FoodIcon size={20} /> {wallet.food}
          </div>
        </div>
      </header>

      {screen === "shop" && <Shop {...props} />}
      {screen === "inventory" && <Inventory {...props} />}
      {screen === "home" && <Home {...props} />}

      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.kind}`}>
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
}
