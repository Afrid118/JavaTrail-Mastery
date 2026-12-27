import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Topological sort and cycles
// Check if prerequisites 0→1, 0→2, 1→3 and 2→3 can be scheduled. Add 3→0 when cycle is true.
public class Main {
    static boolean solve(boolean cycle) {
        int[][] g = {{1,2},{3},{3},cycle ? new int[]{0} : new int[]{}};
        int[] in = new int[4];
        for (int[] row : g) for (int v : row) in[v]++;
        var q = new ArrayDeque<Integer>();
        for (int i = 0; i < 4; i++) if (in[i] == 0) q.add(i);
        int done = 0;
        while (!q.isEmpty()) {
            int u = q.remove(); done++;
            for (int v : g[u]) if (--in[v] == 0) q.add(v);
        }
        return done == 4;
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("true", solve(false));
        check("false", solve(true));
        check("false", solve(2 > 1));
    }
}
