package lilguy.model;

import java.time.Instant;

public record WorkSession(Instant startTime, Instant endTime, int taskId) {
    
}
