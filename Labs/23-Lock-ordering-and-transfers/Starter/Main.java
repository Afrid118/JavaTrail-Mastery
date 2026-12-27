import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Lock ordering and transfers
// Start two concurrent attempts to move amount from account zero to one. Both start with 100. Reject nonpositive or unaffordable transfers. Return account zero’s final balance.
public class Main {
    static int solve(int amount) throws InterruptedException {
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
        check("40", solve(60));
        check("50", solve(25));
        check("100", solve(110));
    }
}
