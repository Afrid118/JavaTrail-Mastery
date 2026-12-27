import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Defensive copying in records
// Build a Team record whose membership does not change when the original list grows. Return the team size.
public class Main {
    static int solve(int extra) {
        record Team(List<String> names) {
            Team { names = List.copyOf(names); }
        }
        var original = new ArrayList<>(List.of("Mira"));
        Team t = new Team(original);
        for (int i = 0; i < extra; i++) original.add("Dev");
        return t.names().size();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("1", solve(2));
        check("1", solve(0));
        check("1", solve(5));
    }
}
