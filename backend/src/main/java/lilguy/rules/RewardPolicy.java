package lilguy.rules;

import lilguy.model.*;

public class RewardPolicy {
    public final static double WORKTIME_BONUS = 1.5;

    // Returns the reward for a task based on its size and whether it was completed during a work session.
    public static Reward rewardFor(TaskSize size, boolean duringWorkSession) {
        if (duringWorkSession) {
            return switch (size) {
                case SMALL -> new Reward((int) Math.ceil(1 * WORKTIME_BONUS), (int) (0 * WORKTIME_BONUS));
                case MEDIUM -> new Reward((int) Math.ceil(2 * WORKTIME_BONUS), (int) Math.ceil(5 * WORKTIME_BONUS));
                case LARGE -> new Reward((int) Math.ceil(3 * WORKTIME_BONUS), (int) Math.ceil(10 * WORKTIME_BONUS));
            };
        }
        return switch (size) {
            case SMALL -> new Reward(1, 0);
            case MEDIUM -> new Reward(2, 5);
            case LARGE -> new Reward(3, 10);
        };
    
    }
}
