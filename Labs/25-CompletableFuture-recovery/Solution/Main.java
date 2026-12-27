import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// CompletableFuture recovery
// Parse a string and divide 100 by it using dependent stages. Recover to −1 for parsing or arithmetic failure.
public class Main {
    static int solve(String text) {
        var start = CompletableFuture.completedFuture(text);
        var parsed = start.thenApply(Integer::parseInt);
        var result = parsed.thenApply(x -> 100 / x);
        return result.exceptionally(error -> -1).join();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("25", solve("4"));
        check("-1", solve("0"));
        check("-1", solve("bad"));
    }
}
