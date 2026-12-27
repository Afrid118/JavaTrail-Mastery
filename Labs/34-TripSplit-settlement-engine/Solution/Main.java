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
        if (paid.length == 0) throw new IllegalArgumentException();
        long sum = 0;
        for (int value : paid) {
            if (value < 0) throw new IllegalArgumentException();
            sum += value;
        }
        int n = paid.length;
        long[] net = new long[n];
        for (int i = 0; i < n; i++) {
            long share = sum / n + (i < sum % n ? 1 : 0);
            net[i] = paid[i] - share;
        }
        StringJoiner plan = new StringJoiner(", ");
        int d = 0, c = 0;
        while (true) {
            while (d < n && net[d] >= 0) d++;
            while (c < n && net[c] <= 0) c++;
            if (d == n || c == n) break;
            long amount = Math.min(-net[d], net[c]);
            net[d] += amount;
            net[c] -= amount;
            plan.add(d + "->" + c + "=" + amount);
        }
        return plan.length() == 0 ? "settled" : plan.toString();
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
