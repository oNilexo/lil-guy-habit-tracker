package lilguy.service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import lilguy.api.Responses.*;
import lilguy.model.*;
import lilguy.rules.*;
import lilguy.storage.*;

/**
 * Every game action goes through here. Each public method:
 * gets the time, loads from the store, checks the rules, saves, returns a response record.
 */
public class GameService {

    private final GameClock clock;
    private final GameStore store;
    private final HungerModel hunger;
    private final RewardPolicy rewards;

    public GameService(GameClock clock, GameStore store, HungerModel hunger, RewardPolicy rewards) {
        this.clock = clock;
        this.store = store;
        this.hunger = hunger;
        this.rewards = rewards;
    }

    /** GET /state: everything the home screen needs, in one response. */
    public synchronized StateResponse getState() {
        Instant now = clock.now();
        return new StateResponse(
                petView(now),
                store.getWallet(),
                taskViews(),
                goalViews(),
                workSessionView(now));
    }

    // ---------- Helpers: turn stored data into response records ----------

    private PetView petView(Instant now) {
        Pet pet = store.getPet();
        double fullness = hunger.currFullness(pet, now);
        return new PetView(
                pet.name(),
                (int) Math.round(fullness),
                hunger.status(fullness),
                isWorking(now),
                pet.cosmetics());
    }

    private List<TaskView> taskViews() {
        List<TaskView> views = new ArrayList<>();
        for (Task task : store.getAllTasks()) {
            views.add(taskView(task));
        }
        return views;
    }

    private TaskView taskView(Task task) {
        return new TaskView(
                task.id(),
                task.title(),
                task.dueDate() == null ? null : task.dueDate().toString(),
                task.size(),
                task.source(),
                task.goalId(),
                toIsoString(task.completedAt()));
    }

    private List<GoalView> goalViews() {
        List<Task> allTasks = store.getAllTasks();
        List<GoalView> views = new ArrayList<>();
        for (Goal goal : store.getAllGoals()) {
            int total = 0;
            int completed = 0;
            for (Task task : allTasks) {
                if (task.goalId() != null && task.goalId() == goal.id()) {
                    total++;
                    if (task.completedAt() != null) {
                        completed++;
                    }
                }
            }
            views.add(new GoalView(goal.id(), goal.title(), completed, total));
        }
        return views;
    }

    private boolean isWorking(Instant now) {
        WorkSession session = store.getWorkSession();
        return session != null && !now.isBefore(session.startTime()) && now.isBefore(session.endTime());
    }

    private WorkSessionView workSessionView(Instant now) {
        if (!isWorking(now)) {
            return null;
        }
        WorkSession session = store.getWorkSession();
        return new WorkSessionView(toIsoString(session.startTime()), toIsoString(session.endTime()));
    }

    /** "2026-12-01T08:00:00Z", or null when there's no time. */
    private static String toIsoString(Instant instant) {
        return instant == null ? null : instant.truncatedTo(ChronoUnit.SECONDS).toString();
    }

    /** POST /calendar/import: adds upcoming events as tasks, skipping ones already imported. */
    public synchronized ImportResponse importCalendar(List<CalendarImport.CalendarEvent> events) {
        LocalDate today = clock.today();
        int added = 0;
        for (CalendarImport.CalendarEvent event : events) {
            if (event.dueDate().isBefore(today)) continue;   // don't import last month's homework
            if (!store.markImported(event.uid())) continue;  // already have it
            store.addTask(event.title(), event.dueDate(), TaskSize.MEDIUM, TaskSource.CALENDAR, null);
            added++;
        }
        return new ImportResponse(added, getState());
    }
}