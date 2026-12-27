import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Binary search for a lower bound
// Find the first index with value at least target in [1,3,3,7,9]. Return the length if none qualifies.
public class Main {
    static int solve(int target) {
        int[] a = {1, 3, 3, 7, 9};
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int m = lo + (hi - lo) / 2;
            if (a[m] < target) lo = m + 1;
            else hi = m;
        }
        return lo;
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("1", solve(3));
        check("4", solve(8));
        check("5", solve(10));
    }
}
