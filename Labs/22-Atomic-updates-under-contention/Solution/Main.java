import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Atomic updates under contention
// Run two virtual threads, each performing rounds increments of a shared counter. Return the exact total after both finish.
public class Main {
    static int solve(int rounds) throws InterruptedException {
        AtomicInteger total = new AtomicInteger();
        Runnable job = () -> {
            for (int i = 0; i < rounds; i++) total.incrementAndGet();
        };
        Thread a = Thread.startVirtualThread(job);
        Thread b = Thread.startVirtualThread(job);
        a.join(); b.join();
        return total.get();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("4", solve(2));
        check("0", solve(0));
        check("1000", solve(500));
    }
}
