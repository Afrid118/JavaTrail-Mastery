import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Transaction boundaries & rollback
// Model a transfer from 80/20. Reject nonpositive amounts, insufficient funds and a destination above 70. Return committed balances separated by a slash.
public class Main {
    static String solve(int amount) {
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
        check("50/50", solve(30));
        check("80/20", solve(60));
        check("80/20", solve(90));
    }
}
