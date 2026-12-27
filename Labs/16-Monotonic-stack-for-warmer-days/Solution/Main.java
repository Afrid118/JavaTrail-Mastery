import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Monotonic stack for warmer days
// Return the days until a strictly warmer temperature for each position, formatted with Arrays.toString. Use zero if no warmer day exists.
public class Main {
    static String solve(int[] a) {
        int[] wait = new int[a.length];
        Deque<Integer> pending = new ArrayDeque<>();
        for (int i = 0; i < a.length; i++) {
            while (!pending.isEmpty() && a[pending.peek()] < a[i]) {
                int j = pending.pop();
                wait[j] = i - j;
            }
            pending.push(i);
        }
        return Arrays.toString(wait);
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("[2, 1, 0]", solve(new int[]{30,28,31}));
        check("[0, 0, 0]", solve(new int[]{20,20,19}));
        check("[1, 2, 1, 0]", solve(new int[]{15,18,16,19}));
    }
}
