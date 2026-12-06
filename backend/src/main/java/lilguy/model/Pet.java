package lilguy.model;

import java.time.Instant;
import java.util.List;

public record Pet(String name, double fullness, Instant fullnessUpdatedAt, List<String> cosmetics) {
    public Pet withName(String name) {
        return new Pet(name, this.fullness, this.fullnessUpdatedAt, this.cosmetics);
    }
}
