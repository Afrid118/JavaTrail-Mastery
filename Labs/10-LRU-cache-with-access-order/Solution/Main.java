import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// LRU cache with access order
// Implement a capacity-two cache. Insert A and B, read the argument, insert C, evict if needed, then return keys oldest first.
public class Main {
    static String solve(String read) {
        var cache = new LinkedHashMap<String,Integer>(4, .75f, true);
        cache.put("A", 1); cache.put("B", 2);
        cache.get(read);
        cache.put("C", 3);
        if (cache.size() > 2) cache.remove(cache.keySet().iterator().next());
        return String.join("", cache.keySet());
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("AC", solve("A"));
        check("BC", solve("B"));
        check("BC", solve("Z"));
    }
}
