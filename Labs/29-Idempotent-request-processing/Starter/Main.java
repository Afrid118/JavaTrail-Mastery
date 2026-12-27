import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Idempotent request processing
// Credit ten units once per distinct comma-separated request ID. Assume well-formed nonempty IDs and a single thread.
public class Main {
    static int solve(String ids) {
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
        check("20", solve("A,B,A"));
        check("10", solve("A,A,A"));
        check("30", solve("X,Y,X,Z,Y"));
    }
}
