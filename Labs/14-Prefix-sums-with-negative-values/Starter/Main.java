import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Prefix sums with negative values
// Count nonempty contiguous subarrays with sum k in expected O(n) time. Include negative values and duplicates.
public class Main {
    static long solve(int[] a, int k) {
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
        check("3", solve(new int[]{1,-1,1}, 1));
        check("3", solve(new int[]{0,0}, 0));
        check("4", solve(new int[]{2,-2,2,-2}, 0));
    }
}
