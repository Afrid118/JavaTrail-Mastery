import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Exact currency and rounding
// Return a one-third display estimate as decimal text with two places and HALF_UP rounding.
public class Main {
    static String solve(String amount) {
        BigDecimal total = new BigDecimal(amount);
        BigDecimal share = total.divide(BigDecimal.valueOf(3), 2, RoundingMode.HALF_UP);
        return share.toPlainString();
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("3.33", solve("10.00"));
        check("3.67", solve("11.00"));
        check("0.01", solve("0.02"));
    }
}
