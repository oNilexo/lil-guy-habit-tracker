const SIZE_LABEL = { SMALL: "Small", MEDIUM: "Medium", LARGE: "Large" };

export default function Home({ state, goTo }) {
  const { pet, wallet, tasks } = state;
  const openTasks = tasks.filter((t) => !t.completedAt);

  return (
    <div className="home">
      <aside className="panel task-list">
        <h2>Task List</h2>
        {openTasks.map((t) => (
          <div key={t.id} className="task">
            <div>Task: {t.title}</div>
            <div>Size: {SIZE_LABEL[t.size]}</div>
            <div>Due: {t.dueDate}</div>
          </div>
        ))}
      </aside>

      <main className="center">
        <div className="lil-guy">🙂</div>
        <div>{pet.name} is {pet.status.toLowerCase()}</div>
        <div className="hunger-bar">
          <div className="hunger-fill" style={{ width: `${pet.fullness}%` }} />
        </div>
      </main>

      <aside className="right">
        <button onClick={() => goTo("shop")}>Shop !!</button>
        <button onClick={() => goTo("inventory")}>Inventory</button>
        <div className="panel stats">
          <div>Coins: {wallet.coins}</div>
          <div>Food: {wallet.food}</div>
        </div>
      </aside>
    </div>
  );
}