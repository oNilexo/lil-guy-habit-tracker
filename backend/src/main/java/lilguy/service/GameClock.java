package lilguy.service;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;

public class GameClock {
    private final Clock realClock;
    private Duration skipped = Duration.ZERO;

    public GameClock(Clock realClock) {
        this.realClock = realClock;
    }

    public synchronized Instant now() {
        return realClock.instant().plus(skipped);
    }

    public LocalDate today() {
        return LocalDate.now(realClock).plusDays(skipped.toDays());
    }

    public synchronized void advance(Duration duration) {
        skipped = skipped.plus(duration);
    }
}
