import { CoinIcon } from "../components/icons";
import { ItemArt } from "../components/Cosmetics";
import Scene from "../components/Scene";

export default function Shop({ state, items, actions }) {
  const coins = state.wallet.coins;

  const section = (title, slot) => (
    <section className="card">
      <h2>{title}</h2>
      <div className="item-grid">
        {items
          .filter((i) => i.slot === slot)
          .map((i) => (
            <div key={i.id} className={i.owned ? "item owned" : "item"}>
              <div className="item-art">
                {slot === "BACKGROUND" ? (
                  <div className="bg-thumb">
                    <Scene id={i.id} />
                  </div>
                ) : (
                  <ItemArt id={i.id} />
                )}
              </div>
              <div className="item-name">{i.name}</div>
              <div className="item-price">
                <CoinIcon size={16} /> {i.price}
              </div>
              <button className="btn btn-small" onClick={() => actions.buy(i.id)} disabled={i.owned || coins < i.price}>
                {i.owned ? "Owned" : coins < i.price ? `Need ${i.price - coins} more` : "Buy"}
              </button>
            </div>
          ))}
      </div>
    </section>
  );

  return (
    <div className="page">
      <h1 className="page-title">Shop</h1>
      <p className="page-sub">Spend your coins on outfits and backgrounds for Lil Guy.</p>
      {section("Clothes", "PET")}
      {section("Backgrounds", "BACKGROUND")}
    </div>
  );
}
