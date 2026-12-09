package lilguy.api;

import java.util.List;

import lilguy.model.*;

/**
 * The exact JSON shapes the backend sends. Each record becomes one JSON object
 * with the same field names. Must match docs/api.md and mock-data/.
 */
public class Responses {

    private Responses() {
        // Only holds the records below; never create a Responses object
    }

    /** GET /state */
    public record StateResponse(
            PetView pet,
            Wallet wallet,
            List<TaskView> tasks,
            List<GoalView> goals,
            WorkSessionView workSession) {
    }

    public record PetView(String name, int fullness, PetStatus status, boolean working, List<String> equipped) {
    }

    public record TaskView(
            long id,
            String title,
            String dueDate,
            TaskSize size,
            TaskSource source,
            Long goalId,
            String completedAt) {
    }

    public record GoalView(long id, String title, int completed, int total) {
    }

    public record WorkSessionView(String startedAt, String endsAt) {
    }

    public record ImportResponse(int added, StateResponse state) {
    }

    /** POST /calendar/events: one event read from an .ics file. dueDate is "YYYY-MM-DD". */
    public record CalendarEventView(String uid, String title, String dueDate) {
    }

    /** Any 400 or 501 response */
    public record ErrorResponse(String error) {
    }
}