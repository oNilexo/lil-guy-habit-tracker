package lilguy.storage;

import java.time.LocalDate;
import java.util.*;

import lilguy.model.*;

/**
 * Holds all game data in memory for the one user. No rules or checks here:
 * GameService decides what's allowed, then saves the result through these methods.
 */
public class GameStore {

    private Pet pet;
    private Wallet wallet;
    private WorkSession workSession; // null when there isn't one

    private final Map<Long, Task> tasks = new LinkedHashMap<>();
    private final Map<Long, Goal> goals = new LinkedHashMap<>();
    private final Set<String> ownedCosmetics = new LinkedHashSet<>();
    private final Set<String> importedUids = new HashSet<>();

    private long nextTaskId = 1;
    private long nextGoalId = 1;

    public GameStore(Pet pet, Wallet wallet) {
        this.pet = pet;
        this.wallet = wallet;
    }

    //  Pet and wallet 

    public Pet getPet() {
        return pet;
    }

    public void setPet(Pet pet) {
        this.pet = pet;
    }

    public Wallet getWallet() {
        return wallet;
    }

    public void setWallet(Wallet wallet) {
        this.wallet = wallet;
    }

    //  Tasks 

    /** Creates a task with the next id and returns it, so the caller knows the id. */
    public Task addTask(String title, LocalDate dueDate, TaskSize size, TaskSource source, Long goalId) {
        Task task = new Task(nextTaskId++, title, dueDate, size, source, goalId, null);
        tasks.put(task.id(), task);
        return task;
    }

    /** Replaces a task that changed, like one that was just completed. Keeps its id. */
    public void saveTask(Task task) {
        tasks.put(task.id(), task);
    }

    public Optional<Task> findTask(long id) {
        return Optional.ofNullable(tasks.get(id));
    }

    public List<Task> getAllTasks() {
        return new ArrayList<>(tasks.values());
    }

    //  Goals 

    public Goal addGoal(String title) {
        Goal goal = new Goal(nextGoalId++, title);
        goals.put(goal.id(), goal);
        return goal;
    }

    public Optional<Goal> findGoal(long id) {
        return Optional.ofNullable(goals.get(id));
    }

    public List<Goal> getAllGoals() {
        return new ArrayList<>(goals.values());
    }

    //  Cosmetics 

    public boolean ownsCosmetic(String cosmeticId) {
        return ownedCosmetics.contains(cosmeticId);
    }

    public void addOwnedCosmetic(String cosmeticId) {
        ownedCosmetics.add(cosmeticId);
    }

    /** A copy, in the order they were bought, so callers can't change the real set. */
    public List<String> getOwnedCosmetics() {
        return new ArrayList<>(ownedCosmetics);
    }

    //  Work session 

    public WorkSession getWorkSession() {
        return workSession;
    }

    public void setWorkSession(WorkSession workSession) {
        this.workSession = workSession;
    }

    /** True the first time this UID is seen, false if it was already imported. */
    public boolean markImported(String uid) {
        return importedUids.add(uid);
    }
}