import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Backpressure with bounded queues
// Offer sequential requests to an empty two-slot buffer without a consumer. Count the rejected requests without blocking.
public class Main {
    static int solve(int arrivals) {
        var q = new ArrayBlockingQueue<Integer>(2);
        int rejected = 0;
        for (int i = 0; i < arrivals; i++) {
            if (!q.offer(i)) rejected++;
        }
        return rejected;
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("2", solve(4));
        check("0", solve(1));
        check("5", solve(7));
    }
}
