import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Keyset pagination
// Return up to two IDs after a given cursor in [2,4,7,10,12], joined by commas. Return empty text if no items remain.
public class Main {
    static String solve(int after) {
        // Implement the method here.
        throw new UnsupportedOperationException("TODO");
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("7,10", solve(4));
        check("10,12", solve(9));
        check("12", solve(10));
    }
}
