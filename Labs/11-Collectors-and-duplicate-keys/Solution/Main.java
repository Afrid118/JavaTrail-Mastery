import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Collectors and duplicate keys
// Aggregate two tea transactions with units 2 and extra using a collector. Return the total.
public class Main {
    static int solve(int extra) {
        record Sale(String item, int units) {}
        var sales = List.of(new Sale("tea", 2), new Sale("tea", extra));
        var totals = sales.stream().collect(Collectors.toMap(
            Sale::item, Sale::units, Integer::sum));
        return totals.get("tea");
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("7", solve(5));
        check("1", solve(-1));
        check("2", solve(0));
    }
}
