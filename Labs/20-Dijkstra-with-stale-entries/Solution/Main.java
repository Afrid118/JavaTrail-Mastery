import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// Dijkstra with stale entries
// Find the shortest distance from 0 to 2. Edges are 0→1 costing 2, 1→2 costing 3 and 0→2 costing direct, between 0 and 100. Use a priority queue.
public class Main {
    static int solve(int direct) {
        record Step(int v, int cost) {}
        int[][][] g = {{{1,2},{2,direct}},{{2,3}},{}};
        int[] d = {0, Integer.MAX_VALUE, Integer.MAX_VALUE};
        var q = new PriorityQueue<Step>(Comparator.comparingInt(Step::cost));
        q.add(new Step(0,0));
        while (!q.isEmpty()) {
            Step s = q.poll();
            if (s.cost() != d[s.v()]) continue;
            for (int[] e : g[s.v()]) {
                int alt = s.cost() + e[1];
                if (alt < d[e[0]]) {
                    d[e[0]] = alt;
                    q.add(new Step(e[0], alt));
                }
            }
        }
        return d[2];
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
        check("5", solve(9));
        check("4", solve(4));
        check("5", solve(5));
    }
}
