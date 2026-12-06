export default function Inventory({ items, goTo, equip }) {
  const owned = items.filter((i) => i.owned);
  return (
    <div className="screen">
      <header className="screen-header">
        <button onClick={() => goTo("home")}>X</button>
      </header>
      <h2>Inventory</h2>
      <div className="item-grid">
        {owned.map((i) => (
          <div key={i.id} className="item">
            <div>{i.name}</div>
            <button onClick={() => equip(i.id)}>{i.equipped ? "Unequip" : "Equip"}</button>
          </div>
        ))}
        {owned.length === 0 && <p>Nothing yet. Visit the shop!</p>}
      </div>
    </div>
  );
}