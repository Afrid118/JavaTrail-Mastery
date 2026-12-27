import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Topological sort and cycles
// Check if prerequisites 0→1, 0→2, 1→3 and 2→3 can be scheduled. Add 3→0 when cycle is true.
public class Main {
    static boolean solve(boolean cycle) {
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
        check("true", solve(false));
        check("false", solve(true));
        check("false", solve(2 > 1));
    }
}
