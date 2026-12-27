import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Bit masks & population counts
// Count the one bits in an int without converting it to text or calling bitCount.
public class Main {
    static int solve(int x) {
        int bits = 0;
        while (x != 0) {
            x &= x - 1;
            bits++;
        }
        return bits;
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("2", solve(12));
        check("0", solve(0));
        check("32", solve(-1));
    }
}
