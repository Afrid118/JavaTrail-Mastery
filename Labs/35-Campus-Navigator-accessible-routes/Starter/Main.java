import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Campus Navigator • accessible routes
// Find a fastest Gate-to-Lab route. Gate→Stairs takes 2 minutes and Stairs→Lab takes 2. Gate→Lift takes liftTime from 1 to 100 and Lift→Lab takes 1. Exclude stairs when accessible is true. Prefer stairs on a tie. Return slash-separated names, a space and total minutes.
public class Main {
    static String solve(boolean accessible, int liftTime) {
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
        check("Gate/Stairs/Lab 4", solve(false, 6));
        check("Gate/Lift/Lab 7", solve(true, 6));
        check("Gate/Lift/Lab 2", solve(false, 1));
    }
}
