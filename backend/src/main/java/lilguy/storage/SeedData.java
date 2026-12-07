package lilguy.storage;

import java.time.Duration;
import java.time.LocalDate;
import java.util.List;

import lilguy.model.*;
import lilguy.service.*;

/** The data the app starts with. Matches mock-data/state.json. Edit freely for the demo. */
public class SeedData {

    private SeedData() {
    }

    public static GameStore create(GameClock clock) {
        GameStore store = new GameStore(
                new Pet("Lil Guy", 72, clock.now(), List.of("party-hat")),
                new Wallet(15, 3));
        store.addOwnedCosmetic("party-hat");

        LocalDate today = clock.today();
        Goal school = store.addGoal("Finish fall quarter");
        Goal habits = store.addGoal("Build healthy habits");

        store.addTask("Read chapter 5", today.plusDays(2), TaskSize.MEDIUM, TaskSource.CANVAS, school.id());
        store.addTask("Problem set 4", today.plusDays(4), TaskSize.LARGE, TaskSource.CANVAS, school.id());
        store.addTask("Go for a 20-minute walk", today, TaskSize.SMALL, TaskSource.MANUAL, habits.id());

        // One task that's already done, so goal progress shows something
        Task desk = store.addTask("Clean my desk", today.minusDays(1), TaskSize.SMALL, TaskSource.MANUAL, habits.id());
        store.saveTask(new Task(desk.id(), desk.title(), desk.dueDate(), desk.size(), desk.source(), desk.goalId(),
                clock.now().minus(Duration.ofHours(20))));

        return store;
    }
}
