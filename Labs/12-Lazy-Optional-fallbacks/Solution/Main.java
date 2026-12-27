import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Lazy Optional fallbacks
// Count how often a fallback supplier runs for one nullable string. Empty text counts as present.
public class Main {
    static int solve(String value) {
        AtomicInteger calls = new AtomicInteger();
        Supplier<String> fallback = () -> { calls.incrementAndGet(); return "guest"; };
        var name = Optional.ofNullable(value);
        name.orElseGet(fallback);
        return calls.get();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("0", solve("Mira"));
        check("1", solve(null));
        check("0", solve(""));
    }
}
