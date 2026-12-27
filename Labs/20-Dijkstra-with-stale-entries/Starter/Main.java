import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Dijkstra with stale entries
// Find the shortest distance from 0 to 2. Edges are 0→1 costing 2, 1→2 costing 3 and 0→2 costing direct, between 0 and 100. Use a priority queue.
public class Main {
    static int solve(int direct) {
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
        check("5", solve(9));
        check("4", solve(4));
        check("5", solve(5));
    }
}
