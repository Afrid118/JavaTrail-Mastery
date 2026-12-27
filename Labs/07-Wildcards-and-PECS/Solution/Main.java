import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Wildcards and PECS
// Copy n and n + 1 from an upper-bounded list into a lower-bounded list. Return the number copied.
public class Main {
    static int solve(int n) {
        List<? extends Number> src = List.of(n, n + 1);
        List<? super Number> dst = new ArrayList<Object>();
        for (Number v : src) dst.add(v);
        return dst.size();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("2", solve(7));
        check("2", solve(-2));
        check("2", solve(10));
    }
}
