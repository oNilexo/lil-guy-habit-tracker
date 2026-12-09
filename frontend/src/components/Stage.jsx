import Pet from "./Pet";
import Scene from "./Scene";

// The pet standing in front of whichever background is equipped.
// `munch` goes up by one each time the pet is fed, which replays the eating animation.
export default function Stage({ pet, items, munch = 0, children }) {
  const background = items.find((i) => i.slot === "BACKGROUND" && i.equipped)?.id ?? "room";
  return (
    <div className="stage">
      <Scene id={background} />
      <div key={munch} className={munch ? "stage-pet munch" : "stage-pet"}>
        <Pet status={pet.status} working={pet.working} equipped={pet.equipped} />
      </div>
      {children}
    </div>
  );
}
