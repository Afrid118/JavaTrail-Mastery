import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Time zones and daylight saving
// Calculate elapsed hours between two consecutive local midnights in New York for the supplied ISO date.
public class Main {
    static long solve(String date) {
        var zone = ZoneId.of("America/New_York");
        var start = LocalDate.parse(date).atStartOfDay(zone);
        var end = start.plusDays(1);
        return Duration.between(start.toInstant(), end.toInstant()).toHours();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("23", solve("2024-03-10"));
        check("25", solve("2024-11-03"));
        check("24", solve("2024-01-15"));
    }
}
