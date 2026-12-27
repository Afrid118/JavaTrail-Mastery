import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Seat booking • concurrent inventory
// Launch one virtual thread per nonempty comma-separated booking ID. Enforce a nonnegative capacity and at most one seat per ID. Wait for every worker and return the booking count.
public class Main {
    static int solve(int capacity, String ids) throws InterruptedException {
        if (capacity < 0) throw new IllegalArgumentException();
        class Inventory {
            final Set<String> booked = new HashSet<>();
            synchronized void reserve(String id) {
                if (booked.size() < capacity) booked.add(id);
            }
        }
        var inventory = new Inventory();
        var workers = new ArrayList<Thread>();
        for (String id : ids.split(",")) {
            workers.add(Thread.startVirtualThread(() -> inventory.reserve(id)));
        }
        for (Thread worker : workers) worker.join();
        return inventory.booked.size();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("2", solve(2, "A,A,B,C"));
        check("2", solve(4, "A,A,B"));
        check("1", solve(1, "X,Y,X"));
    }
}
