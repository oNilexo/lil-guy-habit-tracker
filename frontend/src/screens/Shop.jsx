export default function Shop({ state, items, goTo, buy }) {
  const section = (title, slot) => (
    <>
      <h3>{title}</h3>
      <div className="item-grid">
        {items.filter((i) => i.slot === slot).map((i) => (
          <div key={i.id} className="item">
            <div>{i.name}</div>
            <div>{i.price} coins</div>
            <button
              onClick={() => buy(i.id)}
              disabled={i.owned || state.wallet.coins < i.price}
            >
              {i.owned ? "Owned" : "Buy"}
            </button>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div className="screen">
      <header className="screen-header">
        <button onClick={() => goTo("home")}>Home</button>
        <div>Coins: {state.wallet.coins}</div>
      </header>
      <h2>Shop</h2>
      {section("Clothes", "PET")}
      {section("Backgrounds", "BACKGROUND")}
    </div>
  );
}