package lilguy.model;

import java.time.LocalDate;
import java.time.Instant;

public record Task(long id, String title, LocalDate dueDate, TaskSize size, TaskSource source, Long goalId, Instant completedAt) {

}

