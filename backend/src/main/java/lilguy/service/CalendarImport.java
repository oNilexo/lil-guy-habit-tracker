package lilguy.service;

import java.io.IOException;
import java.net.URI;
import java.net.http.*;
import java.time.*;
import java.time.format.*;
import java.util.*;

/** Downloads an .ics file and turns its events into plain records. No game rules here. */
public class CalendarImport {

    public record CalendarEvent(String uid, String title, LocalDate dueDate) {}

    private static final DateTimeFormatter DATE_TIME = DateTimeFormatter.ofPattern("yyyyMMdd'T'HHmmss");
    private static final int MAX_CHARS = 2_000_000;

    private final HttpClient http = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(5))
            .followRedirects(HttpClient.Redirect.NORMAL)
            .build();
    private final ZoneId zone;

    public CalendarImport(ZoneId zone) {
        this.zone = zone;
    }

    // Fetches the .ics file from the link, checks that it looks like a calendar, and parses it into events.
    public List<CalendarEvent> fetch(String link) {
        HttpRequest request = HttpRequest.newBuilder(toUri(link)).timeout(Duration.ofSeconds(10)).GET().build();
        try {
            HttpResponse<String> res = http.send(request, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() != 200) throw new GameException("Calendar link returned HTTP " + res.statusCode());
            String body = res.body();
            if (body.length() > MAX_CHARS) throw new GameException("That calendar is too big");
            if (!body.contains("BEGIN:VCALENDAR")) throw new GameException("That link isn't an .ics calendar");
            return parse(body);
        } catch (IOException e) {
            throw new GameException("Couldn't download that calendar");
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new GameException("Download was interrupted");
        }
    }

    // Parses the link and makes sure it starts with https:// or webcal://. Throws GameException if not.
    static URI toUri(String link) {
        if (link == null || link.isBlank()) throw new GameException("Paste a calendar link first");
        String s = link.trim();
        if (s.startsWith("webcal://")) s = "https://" + s.substring("webcal://".length());
        try {
            URI uri = URI.create(s);
            if (!("https".equals(uri.getScheme()) || "http".equals(uri.getScheme())) || uri.getHost() == null) {
                throw new GameException("Link must start with https:// or webcal://");
            }
            return uri;
        } catch (IllegalArgumentException e) {
            throw new GameException("That isn't a valid link");
        }
    }

    /** Package-private so it can be unit tested with a hard-coded .ics string. */
    List<CalendarEvent> parse(String ics) {
        // Long lines are "folded": a line starting with a space or tab continues the one before it
        String unfolded = ics.replace("\r\n", "\n").replaceAll("\n[ \t]", "");

        List<CalendarEvent> events = new ArrayList<>();
        boolean inEvent = false;
        String uid = null, title = null;
        LocalDate due = null;

        for (String line : unfolded.split("\n")) {
            if (line.equals("BEGIN:VEVENT")) {
                inEvent = true; uid = null; title = null; due = null;
            } else if (line.equals("END:VEVENT")) {
                if (title != null && due != null) {
                    events.add(new CalendarEvent(uid != null ? uid : title + "@" + due, title, due));
                }
                inEvent = false;
            } else if (inEvent) {
                int colon = line.indexOf(':');
                if (colon < 0) continue;
                String name = line.substring(0, colon).split(";", 2)[0]; // drop params like ;VALUE=DATE
                String value = line.substring(colon + 1);
                switch (name) {
                    case "UID" -> uid = value;
                    case "SUMMARY" -> title = unescape(value);
                    case "DTSTART" -> due = parseDate(value);
                    default -> { }
                }
            }
        }
        return events;
    }

    private LocalDate parseDate(String value) {
        try {
            if (value.length() == 8) return LocalDate.parse(value, DateTimeFormatter.BASIC_ISO_DATE); // all-day
            if (value.endsWith("Z")) { // UTC time: convert, or 11:59pm deadlines land on the next day
                return LocalDateTime.parse(value.substring(0, 15), DATE_TIME)
                        .atOffset(ZoneOffset.UTC).atZoneSameInstant(zone).toLocalDate();
            }
            return LocalDate.parse(value.substring(0, 8), DateTimeFormatter.BASIC_ISO_DATE); // local/TZID time
        } catch (DateTimeParseException | StringIndexOutOfBoundsException e) {
            return null; // skip events with dates we can't read
        }
    }

    private static String unescape(String s) {
        return s.replace("\\n", " ").replace("\\N", " ").replace("\\,", ",").replace("\\;", ";").replace("\\\\", "\\");
    }
}