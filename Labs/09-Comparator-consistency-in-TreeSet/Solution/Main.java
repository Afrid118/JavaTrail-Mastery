import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Comparator consistency in TreeSet
// Sort unique words by length, then alphabetically. Insert cat and the supplied word. Return the size.
public class Main {
    static int solve(String word) {
        Comparator<String> cmp = Comparator.comparingInt(String::length);
        var words = new TreeSet<>(cmp.thenComparing(Comparator.naturalOrder()));
        words.add("cat");
        words.add(word);
        return words.size();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("2", solve("dog"));
        check("1", solve("cat"));
        check("2", solve("ox"));
    }
}
