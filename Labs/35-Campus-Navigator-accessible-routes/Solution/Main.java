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
        record Edge(int to, int cost, boolean stairs) {}
        record Visit(int node, int time) {}
        var g = List.of(
            List.of(new Edge(1,2,true), new Edge(2,liftTime,false)),
            List.of(new Edge(3,2,false)),
            List.of(new Edge(3,1,false)),
            List.<Edge>of());
        int[] dist = {0,999,999,999}, prev = {-1,-1,-1,-1};
        var q = new PriorityQueue<Visit>(Comparator.comparingInt(Visit::time));
        q.add(new Visit(0,0));
        while (!q.isEmpty()) {
            var v = q.remove();
            if (v.time() != dist[v.node()]) continue;
            for (var edge : g.get(v.node())) {
                if (accessible && edge.stairs()) continue;
                int cost = v.time() + edge.cost();
                if (cost >= dist[edge.to()]) continue;
                prev[edge.to()] = v.node();
                dist[edge.to()] = cost;
                q.add(new Visit(edge.to(), cost));
            }
        }
        String[] names = {"Gate","Stairs","Lift","Lab"};
        var route = new ArrayDeque<String>();
        for (int i = 3; i != -1; i = prev[i]) route.addFirst(names[i]);
        return String.join("/", route) + " " + dist[3];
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
