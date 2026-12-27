import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Union–find with path compression
// Count components in an undirected graph on vertices zero through three. Include isolated vertices.
public class Main {
    static int solve(int[][] edges) {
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
        check("2", solve(new int[][]{{0,1},{1,2},{0,2}}));
        check("1", solve(new int[][]{{0,1},{2,3},{1,3}}));
        check("4", solve(new int[][]{}));
    }
}
