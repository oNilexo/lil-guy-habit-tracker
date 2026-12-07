package lilguy.rules;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.time.Instant;
import java.util.List;

import org.junit.jupiter.api.Test;

import lilguy.model.Pet;
import lilguy.model.PetStatus;

class HungerModelTest {

    // Simple numbers make the expected values easy to check by hand:
    // loses 4 fullness per hour, each food restores 25.
    private final HungerModel hunger = new HungerModel(4, 25);

    // A fixed starting time, so every test is the same no matter when it runs.
    private final Instant start = Instant.parse("2026-12-01T09:00:00Z");
    private final Pet pet = new Pet("Lil Guy", 80, start, List.of("party-hat"));

    private Instant hoursLater(double hours) {
        return start.plus(Duration.ofMinutes((long) (hours * 60)));
    }

    // ---------- currentFullness ----------

    @Test
    void noTimePassedMeansNoChange() {
        assertEquals(80, hunger.currFullness(pet, start), 0.001);
    }

    @Test
    void losesFourPerHour() {
        assertEquals(40, hunger.currFullness(pet, hoursLater(10)), 0.001);
    }

    @Test
    void countsPartialHours() {
        // 90 minutes = 1.5 hours = 6 fullness lost. Catches using Duration.toHours(), which would say 1 hour.
        assertEquals(74, hunger.currFullness(pet, hoursLater(1.5)), 0.001);
    }

    @Test
    void reachesExactlyZero() {
        assertEquals(0, hunger.currFullness(pet, hoursLater(20)), 0.001);
    }

    @Test
    void neverDropsBelowZero() {
        assertEquals(0, hunger.currFullness(pet, hoursLater(24 * 7)), 0.001);
    }

    // ---------- feed ----------

    @Test
    void feedingStartsFromCurrentFullnessNotTheSavedValue() {
        Pet fed = hunger.feed(pet, hoursLater(5));

        assertEquals(85, fed.fullness(), 0.001); // 80 - 20 + 25
    }

    @Test
    void feedingSavesTheNewTimestamp() {
        Instant feedTime = hoursLater(5);
        Pet fed = hunger.feed(pet, feedTime);

        assertEquals(feedTime, fed.fullnessUpdatedAt());
        // One hour after feeding, it has only lost one hour's worth
        assertEquals(81, hunger.currFullness(fed, hoursLater(6)), 0.001);
    }

    @Test
    void feedingAStarvingPetStartsFromZero() {
        Pet fed = hunger.feed(pet, hoursLater(24 * 7));

        assertEquals(25, fed.fullness(), 0.001);
    }

    @Test
    void feedingNeverGoesAboveOneHundred() {
        Pet fed = hunger.feed(pet, start); // 80 + 25 would be 105

        assertEquals(100, fed.fullness(), 0.001);
    }

    @Test
    void feedingKeepsNameAndCosmetics() {
        Pet fed = hunger.feed(pet, start);

        assertEquals("Lil Guy", fed.name());
        assertEquals(List.of("party-hat"), fed.cosmetics());
    }

    // ---------- isFull ----------

    @Test
    void isFullAfterFeedingToTheMax() {
        Pet fed = hunger.feed(pet, start);

        assertTrue(hunger.isFull(fed, start));
    }

    @Test
    void isNotFullOnceTimePasses() {
        Pet fed = hunger.feed(pet, start);

        assertFalse(hunger.isFull(fed, hoursLater(1)));
    }

    // ---------- status ----------

    @Test
    void happyAboveFifty() {
        assertEquals(PetStatus.HAPPY, hunger.status(100));
        assertEquals(PetStatus.HAPPY, hunger.status(51));
    }

    @Test
    void hungryFromOneToFifty() {
        assertEquals(PetStatus.HUNGRY, hunger.status(50));
        assertEquals(PetStatus.HUNGRY, hunger.status(1));
    }

    @Test
    void sickAtZero() {
        assertEquals(PetStatus.SICK, hunger.status(0));
    }

    @Test
    void statusMatchesTheRoundedNumberTheUserSees() {
        assertEquals(PetStatus.HAPPY, hunger.status(50.6)); // shows as 51
        assertEquals(PetStatus.HUNGRY, hunger.status(50.4)); // shows as 50
        assertEquals(PetStatus.HUNGRY, hunger.status(0.6)); // shows as 1
        assertEquals(PetStatus.SICK, hunger.status(0.4)); // shows as 0
    }

    // ---------- defaults ----------

    @Test
    void defaultsMatchTheDesign() {
        HungerModel defaults = HungerModel.withDefaults();
        Pet fed = defaults.feed(new Pet("Lil Guy", 0, start, List.of()), start);

        assertEquals(25, fed.fullness(), 0.001); // one food = 25
        assertEquals(21, defaults.currFullness(fed, hoursLater(1)), 0.001); // 4 per hour
    }
}