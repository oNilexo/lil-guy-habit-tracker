import { useEffect, useState } from "react";
import Home from "./screens/Home";
import Shop from "./screens/Shop";
import Inventory from "./screens/Inventory";
import { getState, getItems } from "./api";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [state, setState] = useState(null);
  const [items, setItems] = useState(null);

  useEffect(() => {
    getState().then(setState);
    getItems().then(setItems);
  }, []);
  if (!state || !items) return <p>Loading...</p>;

  const buy = (id) => {
    const item = items.find((i) => i.id === id);
    if (item.owned || state.wallet.coins < item.price) return;
    setItems(items.map((i) => (i.id === id ? { ...i, owned: true } : i)));
    setState({ ...state, wallet: { ...state.wallet, coins: state.wallet.coins - item.price } });
  };

  // One item equipped per slot; clicking an equipped item unequips it
  const equip = (id) => {
    const item = items.find((i) => i.id === id);
    setItems(
      items.map((i) =>
        i.slot === item.slot ? { ...i, equipped: i.id === id ? !i.equipped : false } : i
      )
    );
  };

  const props = { state, items, goTo: setScreen, buy, equip };
  if (screen === "shop") return <Shop {...props} />;
  if (screen === "inventory") return <Inventory {...props} />;
  return <Home {...props} />;
}