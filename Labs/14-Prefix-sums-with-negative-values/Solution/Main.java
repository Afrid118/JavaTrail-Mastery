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
        Map<Long,Long> seen = new HashMap<>();
        seen.put(0L, 1L);
        long sum = 0, count = 0;
        for (int x : a) {
            sum += x;
            count += seen.getOrDefault(sum - k, 0L);
            seen.merge(sum, 1L, Long::sum);
        }
        return count;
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
