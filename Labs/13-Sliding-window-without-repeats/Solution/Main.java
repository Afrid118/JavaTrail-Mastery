import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Sliding window without repeats
// Return the length of the longest substring without repeated characters in an ASCII string. Target expected O(n) time.
public class Main {
    static int solve(String s) {
        Map<Character,Integer> last = new HashMap<>();
        int left = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            left = Math.max(left, last.getOrDefault(c, -1) + 1);
            last.put(c, r);
            best = Math.max(best, r - left + 1);
        }
        return best;
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("2", solve("abba"));
        check("4", solve("abcad"));
        check("0", solve(""));
    }
}
