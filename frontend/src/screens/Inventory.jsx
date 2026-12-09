import { ItemArt } from "../components/Cosmetics";
import Scene from "../components/Scene";
import Stage from "../components/Stage";

export default function Inventory({ state, items, actions, goTo }) {
  const owned = items.filter((i) => i.owned);

  return (
    <div className="page">
      <h1 className="page-title">Inventory</h1>
      <p className="page-sub">Dress up Lil Guy. Mix any clothes, and pick one background.</p>
      <div className="inv">
        <Stage pet={state.pet} items={items} />
        <section className="card">
          <h2>Your stuff</h2>
          <div className="item-grid">
            {owned.map((i) => (
              <div key={i.id} className={i.equipped ? "item equipped" : "item"}>
                <div className="item-art">
                  {i.slot === "BACKGROUND" ? (
                    <div className="bg-thumb">
                      <Scene id={i.id} />
                    </div>
                  ) : (
                    <ItemArt id={i.id} />
                  )}
                </div>
                <div className="item-name">{i.name}</div>
                <button className={i.equipped ? "btn btn-ghost btn-small" : "btn btn-pink btn-small"} onClick={() => actions.equip(i.id)}>
                  {i.equipped ? "Take off" : "Equip"}
                </button>
              </div>
            ))}
          </div>
          {owned.length === 0 && (
            <p className="empty">
              Nothing yet.{" "}
              <button className="link" onClick={() => goTo("shop")}>
                Visit the shop!
              </button>
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
