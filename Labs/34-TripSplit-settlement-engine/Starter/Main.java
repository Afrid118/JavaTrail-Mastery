import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// TripSplit • settlement engine
// Split nonnegative payments in paise across a nonempty group. Give leftover paise to the earliest indices. Match debtors and creditors in index order. Format each payment as debtor->creditor=paise separated by a comma and space, or return settled.
public class Main {
    static String solve(int[] paid) {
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
        check("1->0=333, 2->0=333", solve(new int[]{1000,0,0}));
        check("settled", solve(new int[]{50,50,50}));
        check("0->1=400, 2->1=100", solve(new int[]{0,900,300}));
    }
}
