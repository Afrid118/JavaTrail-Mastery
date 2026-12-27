import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Overload resolution vs dispatch
// Implement the two overloads and one override. Return the result selected by the boolean flag.
public class Main {
    static String solve(boolean narrow) {
        class Base {
            String f(Object x) { return "base"; }
            String f(String x) { return "text"; }
        }
        class Child extends Base {
            String f(Object x) { return "child"; }
        }
        Base b = new Child();
        Object x = "Java";
        return narrow ? b.f((String)x) : b.f(x);
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("child", solve(false));
        check("text", solve(true));
        check("text", solve(1 < 2));
    }
}
