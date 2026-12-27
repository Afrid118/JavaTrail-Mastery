import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// ByteBuffer and endianness
// Write an unsigned 16-bit value in big-endian order and read it in little-endian order. Return an unsigned integer.
public class Main {
    static int solve(int value) {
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
        check("513", solve(258));
        check("256", solve(1));
        check("65280", solve(255));
    }
}
