import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Top K with a bounded heap
// Find the kth largest occurrence among 4,9,2,9,7 with duplicates counted. Reject invalid k.
public class Main {
    static int solve(int k) {
        int[] a = {4, 9, 2, 9, 7};
        if (k < 1 || k > a.length) throw new IllegalArgumentException();
        var heap = new PriorityQueue<Integer>();
        for (int x : a) {
            heap.offer(x);
            if (heap.size() > k) heap.poll();
        }
        return heap.element();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("9", solve(2));
        check("7", solve(3));
        check("2", solve(5));
    }
}
