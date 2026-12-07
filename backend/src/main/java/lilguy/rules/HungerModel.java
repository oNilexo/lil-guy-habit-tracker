package lilguy.rules;

import java.time.Instant;
import java.time.Duration;

import lilguy.model.*;

public class HungerModel {
    public final static double MAX_FULLNESS = 100.0;

    private double fullnessLostPerHour;
    private double fullnessPerFood;

    public static HungerModel withDefaults(){
        return new HungerModel(4, 25);
    }

    public HungerModel(double fullnessLostPerHour, double fullnessPerFood) {
        this.fullnessLostPerHour = fullnessLostPerHour;
        this.fullnessPerFood = fullnessPerFood;
    }

    // Returns the current fullness of the pet based on the last time it was updated and the current time.
     public double currFullness(Pet pet, Instant now) {
        double hoursPassed = Duration.between(pet.fullnessUpdatedAt(), now).toMillis() / 3600000.0;
        return Math.max(0, pet.fullness() - fullnessLostPerHour * hoursPassed);
    }

    // Returns a new Pet object with the updated fullness and fullnessUpdatedAt time after feeding the pet.
    public Pet feed(Pet pet, Instant now) {
        double newFullness = Math.min(MAX_FULLNESS, currFullness(pet, now) + fullnessPerFood);
        return new Pet(pet.name(), newFullness, now, pet.cosmetics());
    }

    // Returns if the pet is full based on its current fullness and the current time.
    public boolean isFull(Pet pet, Instant now) {
        return Math.round(currFullness(pet, now)) >= MAX_FULLNESS;
    }

    // Returns Happy if fullness > 50, Hungry if fullness > 0, and Sick if fullness <= 0.
    public PetStatus status(double fullness) {
        long shown = Math.round(fullness);
        if (shown > 50) {
            return PetStatus.HAPPY;
        }
        if (shown > 0) {
            return PetStatus.HUNGRY;
        }
        return PetStatus.SICK;
    }
}
