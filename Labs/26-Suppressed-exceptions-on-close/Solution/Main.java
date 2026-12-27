import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Suppressed exceptions on close
// Simulate body failure in modes 0 and 2 and close failure in modes 1 and 2. Return the primary message, a slash and the suppressed count.
public class Main {
    static String solve(int mode) {
        class Resource implements AutoCloseable {
            public void close() throws IOException {
                if (mode != 0) throw new IOException("close");
            }
        }
        try (var r = new Resource()) {
            if (mode != 1) throw new IOException("body");
            return "ok";
        } catch (IOException e) {
            return e.getMessage() + "/" + e.getSuppressed().length;
        }
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("body/1", solve(2));
        check("close/0", solve(1));
        check("body/0", solve(0));
    }
}
