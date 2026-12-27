import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// 0/1 knapsack in one dimension
// Maximize value for nonnegative capacity with weights [2,3,4] and values [4,5,7]. Use each item at most once and O(capacity) space.
public class Main {
    static int solve(int capacity) {
        int[] w = {2,3,4}, v = {4,5,7};
        int[] dp = new int[capacity + 1];
        for (int i = 0; i < w.length; i++) {
            for (int c = capacity; c >= w[i]; c--) {
                dp[c] = Math.max(dp[c], dp[c - w[i]] + v[i]);
            }
        }
        return dp[capacity];
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("9", solve(5));
        check("7", solve(4));
        check("11", solve(6));
    }
}
