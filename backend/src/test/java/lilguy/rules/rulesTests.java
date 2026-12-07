package lilguy.rules;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.time.Instant;
import java.util.List;

import org.junit.jupiter.api.Test;

import lilguy.model.*;

class RewardPolicyTest {

    private final RewardPolicy rewards = new RewardPolicy();

    @Test
    void mediumTaskPaysTwoFoodAndFiveCoins() {
        assertEquals(new Reward(2, 5), rewards.rewardFor(TaskSize.MEDIUM, false));
    }

    @Test
    void smallTaskPaysOneCoin() {
        assertEquals(new Reward(1, 0), rewards.rewardFor(TaskSize.SMALL, false));
    }

    @Test
    void largeTaskPaysThreeCoinsAndTenFood() {
        assertEquals(new Reward(3, 10), rewards.rewardFor(TaskSize.LARGE, false));
    }

    @Test
    void taskDuringWorkSession() {
        assertEquals(new Reward(3, 8), rewards.rewardFor(TaskSize.MEDIUM, true));
    }
}