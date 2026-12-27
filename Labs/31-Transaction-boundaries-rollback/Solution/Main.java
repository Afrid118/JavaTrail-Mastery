import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Transaction boundaries & rollback
// Model a transfer from 80/20. Reject nonpositive amounts, insufficient funds and a destination above 70. Return committed balances separated by a slash.
public class Main {
    static String solve(int amount) {
        record Ledger(int a, int b) {}
        Ledger saved = new Ledger(80, 20);
        if (amount > 0 && amount <= saved.a()) {
            int debit = saved.a() - amount;
            int credit = saved.b() + amount;
            if (credit <= 70) saved = new Ledger(debit, credit);
        }
        return saved.a() + "/" + saved.b();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("50/50", solve(30));
        check("80/20", solve(60));
        check("80/20", solve(90));
    }
}
