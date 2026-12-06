package lilguy.model;

import java.time.LocalDate;
import java.time.Instant;

public record Task(int id, String title,  LocalDate dueDate, TaskSize size, TaskSource source, int goalId, Instant completedAt) {

}

