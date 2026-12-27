import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Optimistic locking & lost updates
// Model a conditional credit of ten on balance 90 at version 3. Return balance/version after a match or conflict on mismatch.
public class Main {
    static String solve(int expected) {
        record Row(int balance, int version) {}
        Row current = new Row(90, 3);
        if (current.version() != expected) return "conflict";
        Row next = new Row(current.balance() + 10, current.version() + 1);
        return next.balance() + "/" + next.version();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("100/4", solve(3));
        check("conflict", solve(2));
        check("conflict", solve(4));
    }
}
