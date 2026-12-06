package lilguy;

import io.javalin.Javalin;

public class App {
    public static void main(String[] args) {
        Javalin.create(config -> {
            config.bundledPlugins.enableCors(cors -> cors.addRule(rule -> rule.anyHost()));
            config.routes.get("/", ctx -> ctx.result("Lil Guy backend is running"));
        }).start(7070);
    }
}