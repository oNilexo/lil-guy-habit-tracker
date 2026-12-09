package lilguy;

import java.time.Clock;
import java.time.ZoneId;

import io.javalin.Javalin;
import lilguy.api.Responses.CalendarEventView;
import lilguy.api.Responses.ErrorResponse;
import lilguy.rules.*;
import lilguy.storage.*;
import lilguy.service.*;

public class App {
    public static void main(String[] args) {
        // One time zone for the whole game, so "today" and calendar due dates agree
        ZoneId zone = ZoneId.of("America/Los_Angeles");
        GameClock clock = new GameClock(Clock.system(zone));
        GameStore store = SeedData.create(clock);
        GameService game = new GameService(clock, store, HungerModel.withDefaults(), new RewardPolicy());
        CalendarImport calendar = new CalendarImport(zone);

        Javalin.create(config -> {
            config.bundledPlugins.enableCors(cors -> cors.addRule(rule -> rule.anyHost()));
            config.routes.get("/", ctx -> ctx.result("Lil Guy backend is running"));
            config.routes.get("/state", ctx -> ctx.json(game.getState()));
            config.routes.post("/calendar/import", ctx -> {
                ImportRequest body = ctx.bodyAsClass(ImportRequest.class);
                var events = calendar.fetch(body.url());      // network call, outside the game lock
                ctx.json(game.importCalendar(events));
            });
            config.routes.post("/calendar/events", ctx -> {
                ImportRequest body = ctx.bodyAsClass(ImportRequest.class);
                ctx.json(calendar.fetch(body.url()).stream()
                        .map(e -> new CalendarEventView(e.uid(), e.title(), e.dueDate().toString()))
                        .toList());
            });
            config.routes.exception(GameException.class, (e, ctx) ->
            ctx.status(400).json(new ErrorResponse(e.getMessage())));
        }).start(7070);
    }
}

record ImportRequest(String url) {}