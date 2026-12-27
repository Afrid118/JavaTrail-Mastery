import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Value equality & hash collisions
// Insert Aa and a supplied key into a map. Return the number of distinct keys.
public class Main {
    static int solve(String second) {
        var map = new HashMap<String,Integer>();
        map.put("Aa", 1);
        map.put(second, 2);
        return map.size();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("2", solve("BB"));
        check("1", solve("Aa"));
        check("1", solve(new String("Aa")));
    }
}
