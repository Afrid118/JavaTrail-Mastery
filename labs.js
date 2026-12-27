// Each exercise uses three executable test cases. The third is reserved for prediction.
const baseCount=course.length
function path(name){section(name,'Mastery')}
function lab(title,info,signature,body,cases,q,answers,why,task,hint){
const lines=body.trim().split('\n')
const test=cases.split('|').map(raw=>{
 const [arg,out,...trace]=raw.split('~')
 return {arg,out,frames:trace.map(t=>{const [line,note,...cells]=t.split('^');return [+line+1,'Trace',note,cells]})}
})
add(title,info,'Arguments',test.slice(0,2).map(c=>c.arg),x=>{
const c=test.find(t=>t.arg===x)
return ['static '+signature+' {\n'+lines.map(l=>'    '+l).join('\n')+'\n}\n// solve('+x+')',[...c.frames,[lines.length+3,'Returned value','The caller receives this result.',[c.out]]]]},q,answers,why,task)
Object.assign(course.at(-1),{signature,body:body.trim(),test,hint})
}
function program(l,solution){
return `import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;
import java.math.*;
import java.time.*;
import java.nio.*;
import java.io.*;

// ${l.title}
// ${l.task}
public class Main {
    static ${l.signature} {
${(solution?l.body:'// Implement the method here.\nthrow new UnsupportedOperationException("TODO");').split('\n').map(x=>'        '+x).join('\n')}
    }

    static void check(String expected, Object actual) {
        if (!expected.equals(String.valueOf(actual))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
        System.out.println("Passed " + expected);
    }

    public static void main(String[] args) throws Exception {
${l.test.map(c=>'        check('+JSON.stringify(c.out)+', solve('+c.arg+'));').join('\n')}
    }
}
`
}
path('Java under the hood')
lab('Overflow before widening','Java chooses an arithmetic type from the operands. Assigning an int product to a long happens after multiplication, so a large product may already have wrapped. Promote one operand before multiplying.','long solve(int side)',`
long wide = side;
return wide * side;`,
'50000~2500000000~1^Promote the side before computing area.^50000^long~2^An int product would wrap to −1794967296.^50000 × 50000^2500000000|46340~2147395600~1^This value still fits when squared as an int.^46340^long~2^Compare with Integer.MAX_VALUE, 2147483647.^2147395600|46341~2147488281',
'Which expression promotes before multiplication?','1L * x * x|(long)(x * x)|x * x + 0L','Multiplication associates left to right. The first product already contains a long.','Compute the square of any int, including Integer.MIN_VALUE, without losing information.','The square of the smallest int fits in a signed long. Test the values immediately around 46340.')
lab('Bit masks & population counts','In two’s complement, subtracting one flips the lowest set bit and all lower zeros. AND with the old word removes exactly that bit. Each iteration does useful work even for sparse words.','int solve(int x)',`
int bits = 0;
while (x != 0) {
    x &= x - 1;
    bits++;
}
return bits;`,
'12~2~3^Clear the lowest set bit.^1100^1011^1000~3^The next operation removes the last one.^1000^0111^0000~6^Two iterations counted two bits.^2|0~0~2^The loop condition fails immediately.^0000^false~6^No increments were performed.^0|-1~32',
'What is the running time for k set bits?','O(k + 1)|O(k²)|O(2ᵏ)','Each pass clears one set bit. A zero input only needs the initial check.','Count the one bits in an int without converting it to text or calling bitCount.','A negative value still has a finite 32-bit representation. A positive-only loop condition fails for it.')
lab('Unicode & surrogate pairs','String indices count UTF-16 code units. Some symbols occupy two units. A code point count combines a valid surrogate pair, while a displayed grapheme can still contain several code points.','int solve(String s)',`
int end = s.length();
return s.codePointCount(0, end);`,
'"A🚀"~2~1^A occupies one unit and the rocket occupies two.^A^D83D^DE80~2^The surrogate pair contributes one code point.^A^🚀|"Java"~4~1^Each of these letters occupies one unit.^J^a^v^a~2^There are no surrogate pairs to combine.^4 units^4 points|"🙂🙂x"~3',
'Does a base letter plus a combining accent always count as one code point?','No|Yes|Only in UTF-16','A user may see one grapheme even when the text contains two code points.','Count code points across the entire string. Handle an empty string and supplementary characters.','Use the exclusive end index in UTF-16 units. Compare your result with length().')
lab('Overload resolution vs dispatch','Overloading uses the declared argument type at compile time. Overriding dispatches the chosen signature on the runtime receiver. Treat these as two separate decisions.','String solve(boolean narrow)',`
class Base {
    String f(Object x) { return "base"; }
    String f(String x) { return "text"; }
}
class Child extends Base {
    String f(Object x) { return "child"; }
}
Base b = new Child();
Object x = "Java";
return narrow ? b.f((String)x) : b.f(x);`,
'false~child~8^A Base reference points at a Child.^Base^Child~9^The compiler sees x as Object.^Object^f(Object)~10^The receiver overrides this signature.^Child^child|true~text~8^The same runtime receiver is used.^Base^Child~10^The cast selects the String overload inherited from Base.^String^f(String)^text|1 < 2~text',
'What changes if only the runtime argument is a String?','The declared type still selects the overload|The String overload always wins|It fails to compile','Overload resolution uses the expression type. The runtime receiver controls overriding.','Implement the two overloads and one override. Return the result selected by the boolean flag.','Draw a table of the two signatures and mark which one Child overrides.')
lab('Value equality & hash collisions','Two unequal keys may share a hash. A hash table uses the hash to narrow the search, then compares keys for equality. Equal keys must have equal hashes and should keep stable equality while stored.','int solve(String second)',`
var map = new HashMap<String,Integer>();
map.put("Aa", 1);
map.put(second, 2);
return map.size();`,
'"BB"~2~2^The first key has hash 2112.^Aa^2112~3^BB hashes to 2112 as well but equals returns false.^Aa = 1^BB = 2|"Aa"~1~2^Insert a single mapping.^Aa = 1~3^The equal key replaces the value.^Aa = 2|new String("Aa")~1',
'Can unequal keys have the same hash?','Yes|No|Only when both are null','For Aa, 31 × 65 + 97 equals 2112. BB gives 31 × 66 + 66, also 2112.','Insert Aa and a supplied key into a map. Return the number of distinct keys.','Do not count distinct hash codes. Test separately allocated strings with equal content.')
lab('Defensive copying in records','A record makes its component fields final, but a mutable list inside it can still change. Take a snapshot at the boundary. A shallow copy is sufficient here because String elements are immutable.','int solve(int extra)',`
record Team(List<String> names) {
    Team { names = List.copyOf(names); }
}
var original = new ArrayList<>(List.of("Mira"));
Team t = new Team(original);
for (int i = 0; i < extra; i++) original.add("Dev");
return t.names().size();`,
'2~1~5^The constructor stores a snapshot.^source 1^team 1~6^Only the source receives the two additions.^source 3^team 1|0~1~5^The snapshot starts with one name.^source 1^team 1~6^No changes are requested.^source 1^team 1|5~1',
'What if the list contains mutable objects?','Elements can still be shared|All elements are cloned|Records prevent every mutation','List.copyOf copies the list structure. It does not recursively copy each element.','Build a Team record whose membership does not change when the original list grows. Return the team size.','Use a compact constructor. An unmodifiable view of the original list would still reflect later changes.')
path('Generics & data design')
lab('Wildcards and PECS','A List<Integer> is not a List<Number>. A producer with an upper bound can supply a Number. A consumer with a lower bound can safely accept Number values. Choose the narrowest contract callers need.','int solve(int n)',`
List<? extends Number> src = List.of(n, n + 1);
List<? super Number> dst = new ArrayList<Object>();
for (Number v : src) dst.add(v);
return dst.size();`,
'7~2~1^Read Integer values through the Number bound.^7^8~2^An Object list can accept both Numbers.^empty~3^Transfer both values in order.^7^8|-2~2~1^The bound depends on type, not sign.^-2^-1~3^Both values satisfy the destination contract.^-2^-1|10~2',
'What can you safely read from List<? super Integer> without a cast?','Object|Integer|Double','The actual list could contain unrelated Object values. Only Object is guaranteed on reads.','Copy n and n + 1 from an upper-bounded list into a lower-bounded list. Return the number copied.','Producer extends, consumer super. Try adding an Integer to src and explain the compiler error.')
lab('Type erasure & runtime checks','At runtime, an ArrayList generally does not retain the element type supplied by the caller. Pass a Class token when a method must check the runtime type of an individual value.','boolean solve(Object x)',`
Class<String> type = String.class;
return type.isInstance(x);`,
'"42"~true~1^Capture a runtime token.^String.class~2^A string containing digits still has type String.^"42"^true|42~false~1^The token still represents String.^String.class~2^Boxing produces an Integer.^Integer^false|null~false',
'Which test is legal for an Object x?','x instanceof List<?>|x instanceof List<String>|x instanceof T for an unbounded type parameter','List<?> is reifiable. A runtime test cannot recover the generic element type from an arbitrary list.','Check whether a supplied Object is a String using a runtime type token. Return false for null.','Use Class.isInstance. A direct call to x.getClass() would fail for null.')
lab('Comparator consistency in TreeSet','TreeSet treats compare(a,b) == 0 as a duplicate. Sorting by length alone can silently drop different words of the same length. Add a deterministic tie-breaker.','int solve(String word)',`
Comparator<String> cmp = Comparator.comparingInt(String::length);
var words = new TreeSet<>(cmp.thenComparing(Comparator.naturalOrder()));
words.add("cat");
words.add(word);
return words.size();`,
'"dog"~2~1^Both words have length three.^cat 3^dog 3~2^Lexical order breaks a tie.^cat < dog~4^Both words survive.^cat^dog|"cat"~1~2^Both length and text tie.^3 = 3^cat = cat~4^The second insertion is ignored.^cat|"ox"~2',
'With length alone, how many of red and sky survive?','1|2|0','The comparator returns zero. A sorted set therefore regards both values as one key.','Sort unique words by length, then alphabetically. Insert cat and the supplied word. Return the size.','Compose comparators with thenComparing. Do not subtract lengths when a comparison API is available.')
lab('LRU cache with access order','Least recently used eviction depends on reads as well as writes. A LinkedHashMap configured for access order moves a successful lookup to the newest end. Ordinary insertion order does not.','String solve(String read)',`
var cache = new LinkedHashMap<String,Integer>(4, .75f, true);
cache.put("A", 1); cache.put("B", 2);
cache.get(read);
cache.put("C", 3);
if (cache.size() > 2) cache.remove(cache.keySet().iterator().next());
return String.join("", cache.keySet());`,
'"A"~AC~2^Oldest key is on the left.^A^B~3^A read promotes A.^B^A~4^Insert C before enforcing capacity.^B^A^C~5^Evict B.^A^C|"B"~BC~2^Start with A then B.^A^B~3^B is already newest.^A^B~5^Evict A after adding C.^B^C|"Z"~BC',
'Does an unsuccessful get promote a key?','No|Yes|It clears the cache','A miss has no entry to move. The oldest existing key remains first.','Implement a capacity-two cache. Insert A and B, read the argument, insert C, evict if needed, then return keys oldest first.','Use the three-argument constructor with accessOrder enabled. Each operation has expected constant time before formatting.')
lab('Collectors and duplicate keys','A two-argument toMap collector rejects duplicate keys. Define a merge operation when repeated keys are valid. Addition combines partial totals regardless of partition boundaries for these small integer values.','int solve(int extra)',`
record Sale(String item, int units) {}
var sales = List.of(new Sale("tea", 2), new Sale("tea", extra));
var totals = sales.stream().collect(Collectors.toMap(
    Sale::item, Sale::units, Integer::sum));
return totals.get("tea");`,
'5~7~2^Create two sales for one key.^tea 2^tea 5~4^Merge the collision by adding units.^2 + 5^7|-1~1~2^A return reduces total units.^tea 2^tea −1~4^The merge preserves signed quantities.^2 − 1^1|0~2',
'Without a merge function, what happens for duplicate keys here?','IllegalStateException|The last value always wins|Both values disappear','The basic toMap overload rejects repeated keys even if the values happen to be equal.','Aggregate two tea transactions with units 2 and extra using a collector. Return the total.','Use a record for one sale and provide the third argument of toMap.')
lab('Lazy Optional fallbacks','Arguments to orElse are evaluated before the call. orElseGet accepts a supplier and calls it only for an empty Optional. This matters when a fallback opens a file or performs a costly lookup.','int solve(String value)',`
AtomicInteger calls = new AtomicInteger();
Supplier<String> fallback = () -> { calls.incrementAndGet(); return "guest"; };
var name = Optional.ofNullable(value);
name.orElseGet(fallback);
return calls.get();`,
'"Mira"~0~3^The Optional has a value.^Mira~4^The supplier stays idle.^calls 0|null~1~3^The Optional is empty.^empty~4^The supplier runs once.^guest^calls 1|""~0',
'Is an empty string absent in Optional.ofNullable("")?','No|Yes|Only if trimmed','Only null maps to an empty Optional. Use filter if blank strings should also be rejected.','Count how often a fallback supplier runs for one nullable string. Empty text counts as present.','Put the increment inside the supplier. Compare orElseGet(fallback) with orElse(fallback.get()).')
path('Algorithm engineering')
lab('Sliding window without repeats','Maintain a window in which every character appears once. When a duplicate appears, move the left boundary past its previous occurrence. Never move it backwards. Each character is processed once with expected constant-time map operations.','int solve(String s)',`
Map<Character,Integer> last = new HashMap<>();
int left = 0, best = 0;
for (int r = 0; r < s.length(); r++) {
    char c = s.charAt(r);
    left = Math.max(left, last.getOrDefault(c, -1) + 1);
    last.put(c, r);
    best = Math.max(best, r - left + 1);
}
return best;`,
'"abba"~2~7^Read a then b. The longest window has length two.^a^b~5^The next b forces left to index two.^·^·^b~5^The old a at zero cannot move left backwards.^·^·^b^a|"abcad"~4~7^Track the first three distinct letters.^a^b^c~5^Drop the first a when the next one arrives.^·^b^c^a~7^Extend by d to reach four.^b^c^a^d|""~0',
'What breaks if left is assigned the previous position plus one without Math.max?','A stale position can reopen an invalid window|The map cannot contain letters|Every input returns zero','In abba the last a lies outside the current window. Moving back would count repeated b twice.','Return the length of the longest substring without repeated characters in an ASCII string. Target expected O(n) time.','Store the latest position, not a frequency. The inclusive window length is right − left + 1.')
lab('Prefix sums with negative values','Two prefix sums that differ by k enclose a subarray with sum k. Count earlier prefixes with the required value before inserting the current prefix. This works even when negative values make the running sum decrease.','long solve(int[] a, int k)',`
Map<Long,Long> seen = new HashMap<>();
seen.put(0L, 1L);
long sum = 0, count = 0;
for (int x : a) {
    sum += x;
    count += seen.getOrDefault(sum - k, 0L);
    seen.merge(sum, 1L, Long::sum);
}
return count;`,
'new int[]{1,-1,1}, 1~3~2^The empty prefix occurs once.^0 × 1~6^Prefix one matches the empty prefix.^sum 1^count 1~7^The second prefix is zero. Now two prefixes equal zero.^0 × 2~6^The final one pairs with both zero prefixes.^1 + 2^3|new int[]{0,0}, 0~3~2^Seed the empty prefix.^0 × 1~6^The first zero matches one earlier prefix.^count 1~6^The second zero matches two earlier prefixes.^count 3|new int[]{2,-2,2,-2}, 0~4',
'Why look up sum − k before updating seen?','To exclude empty ranges for k = 0|To keep keys sorted|To skip negative numbers','The current prefix must not match itself. Only previous positions start a nonempty range.','Count nonempty contiguous subarrays with sum k in expected O(n) time. Include negative values and duplicates.','Initialize the map with one empty prefix. Store frequencies because several earlier prefixes may have the same sum.')
lab('Binary search for a lower bound','Keep a half-open interval [lo, hi). Every index below lo is too small. Every valid index at or above hi already satisfies the threshold. Each iteration shrinks the uncertain region until both boundaries meet.','int solve(int target)',`
int[] a = {1, 3, 3, 7, 9};
int lo = 0, hi = a.length;
while (lo < hi) {
    int m = lo + (hi - lo) / 2;
    if (a[m] < target) lo = m + 1;
    else hi = m;
}
return lo;`,
'3~1~4^The middle value equals three. Keep the earlier half.^lo 0^mid 2^hi 5~6^Index one also matches. Move hi to one.^lo 0^hi 1~5^The first value is too small. Both bounds meet at one.^lo 1^hi 1|8~4~5^At index two, three is too small.^lo 3^hi 5~6^At index four, nine is large enough.^lo 3^hi 4~5^At index three, seven is too small.^lo 4^hi 4|10~5',
'Why keep searching on equality?','An earlier equal element may exist|The array is unsorted|Equality means failure','Returning immediately can locate any duplicate. Moving hi preserves the first qualifying index as a candidate.','Find the first index with value at least target in [1,3,3,7,9]. Return the length if none qualifies.','Use hi = length and never index hi directly. Show why lo increases or hi decreases at every step.')
lab('Monotonic stack for warmer days','Keep indices of days waiting for a strictly warmer temperature. The stack holds nonincreasing temperatures from bottom to top. A warmer day resolves every cooler day on top. Each index enters and leaves at most once.','String solve(int[] a)',`
int[] wait = new int[a.length];
Deque<Integer> pending = new ArrayDeque<>();
for (int i = 0; i < a.length; i++) {
    while (!pending.isEmpty() && a[pending.peek()] < a[i]) {
        int j = pending.pop();
        wait[j] = i - j;
    }
    pending.push(i);
}
return Arrays.toString(wait);`,
'new int[]{30,28,31}~[2, 1, 0]~8^Both days are unresolved after day one.^30^28~6^At 31, day one waits one day.^28 → 31^1 day~6^Day zero also resolves. The final day stays zero.^2^1^0|new int[]{20,20,19}~[0, 0, 0]~4^Equal temperatures do not resolve each other.^20^20~8^Nineteen is cooler. All entries remain pending.^20^20^19|new int[]{15,18,16,19}~[1, 2, 1, 0]',
'Why store indices instead of only temperatures?','To calculate distances|To sort in place|To permit nulls','An index identifies both the temperature and the output position. The distance is current index minus saved index.','Return the days until a strictly warmer temperature for each position, formatted with Arrays.toString. Use zero if no warmer day exists.','Pop while the current temperature is greater. Equal values must stay on the stack.')
lab('Top K with a bounded heap','Keep only the k largest items seen so far. The smallest retained item is the threshold for the next candidate. Inserting and trimming costs O(log k) per item for k above one, with O(k) auxiliary storage.','int solve(int k)',`
int[] a = {4, 9, 2, 9, 7};
if (k < 1 || k > a.length) throw new IllegalArgumentException();
var heap = new PriorityQueue<Integer>();
for (int x : a) {
    heap.offer(x);
    if (heap.size() > k) heap.poll();
}
return heap.element();`,
'2~9~5^Show retained values in sorted order for clarity.^4^9~6^Adding two evicts two.^4^9~6^Adding nine evicts four. Seven then evicts itself.^9^9|3~7~5^The first three values fit.^2^4^9~6^The next nine displaces two.^4^9^9~6^Seven displaces four.^7^9^9|5~2',
'Which value is exposed by the min-heap at the end?','The kth largest|Always the maximum|The median for every k','The heap contains k largest occurrences. Its smallest member is exactly the kth largest.','Find the kth largest occurrence among 4,9,2,9,7 with duplicates counted. Reject invalid k.','Use a min-heap. Remove its minimum only when size exceeds k. Iteration order is not a sorted view.')
lab('Union–find with path compression','Represent each connected component by a root. A union joins different roots. Path halving shortens future searches by linking nodes to grandparents. With union by size, the amortized cost is nearly constant.','int solve(int[][] edges)',`
class DSU {
    int[] p = {0,1,2,3}, size = {1,1,1,1};
    int root(int x) {
        while (x != p[x]) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
}
DSU d = new DSU();
int count = 4;
for (int[] e : edges) {
    int a = d.root(e[0]), b = d.root(e[1]);
    if (a == b) continue;
    if (d.size[a] < d.size[b]) { int t = a; a = b; b = t; }
    d.p[b] = a;
    d.size[a] += d.size[b];
    count--;
}
return count;`,
'new int[][]{{0,1},{1,2},{0,2}}~2~9^Every vertex begins alone.^0^1^2^3~14^Join the first two vertices.^01^2^3~14^Attach vertex two to their root.^012^3~12^The last edge is redundant.^012^3|new int[][]{{0,1},{2,3},{1,3}}~1~14^The first two edges create pairs.^01^23~14^The final edge joins the two components.^0123|new int[][]{}~4',
'When should the component count decrease?','Only when distinct roots merge|For every edge|Only for duplicate edges','Connecting already connected vertices makes no new component change.','Count components in an undirected graph on vertices zero through three. Include isolated vertices.','Start at four. Find both roots, attach the smaller tree and update its new root size.')
lab('Topological sort and cycles','A vertex with zero incoming edges has no unmet prerequisites. Process it and remove its outgoing edges. If unprocessed vertices remain with no available start, the graph contains a directed cycle.','boolean solve(boolean cycle)',`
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
return done == 4;`,
'false~true~3^Count incoming edges at each vertex.^0^1^1^2~5^Only vertex zero is ready.^queue 0~9^Removing zero releases one and two.^1^2~11^Both feed three. All four finish.^0^1^2^3|true~false~3^A return edge from three to zero changes the first count.^1^1^1^2~5^There is no start vertex.^empty queue~11^No vertex can finish.^0 of 4|2 > 1~false',
'How much work does the adjacency-list algorithm perform?','O(V + E)|O(V × E) always|O(log V)','Each vertex enters the queue at most once. Each edge is counted and removed at most once.','Check if prerequisites 0→1, 0→2, 1→3 and 2→3 can be scheduled. Add 3→0 when cycle is true.','Count the processed vertices. Releasing a node before its last prerequisite completes gives incorrect schedules.')
lab('Dijkstra with stale entries','With nonnegative weights, the smallest unsettled distance can be finalized. A priority queue may contain old distances for the same vertex. Skip a queued entry if a better route is already known.','int solve(int direct)',`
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
return d[2];`,
'9~5~3^Distances begin at zero and infinity.^0^∞^∞~12^Relax the two direct edges.^0^2^9~12^Going through vertex one costs five.^0^2^5~8^The queued cost nine is stale.^9 ignored^5 retained|4~4~12^Direct routes set the initial costs.^0^2^4~11^Via one costs five, so it cannot improve four.^5 rejected^4 retained|5~5',
'What makes the usual finalization proof fail?','Negative edge weights|Tied distances|Parallel positive edges','A negative edge may improve a distance after the vertex has been finalized.','Find the shortest distance from 0 to 2. Edges are 0→1 costing 2, 1→2 costing 3 and 0→2 costing direct, between 0 and 100. Use a priority queue.','Relax only strict improvements. The graph has two possible routes, so compare the algorithm with min(direct, 5).')
lab('0/1 knapsack in one dimension','Let dp[c] be the best value using at most capacity c. Scan capacities downward for each item so dp[c − weight] still refers to the previous item set. An upward scan could spend the same item twice.','int solve(int capacity)',`
int[] w = {2,3,4}, v = {4,5,7};
int[] dp = new int[capacity + 1];
for (int i = 0; i < w.length; i++) {
    for (int c = capacity; c >= w[i]; c--) {
        dp[c] = Math.max(dp[c], dp[c - w[i]] + v[i]);
    }
}
return dp[capacity];`,
'5~9~2^Every capacity starts at zero.^0^0^0^0^0^0~5^Process weight two once.^0^0^4^4^4^4~5^Weight three combines with weight two at capacity five.^0^0^4^5^5^9~5^Weight four improves capacity four only.^0^0^4^5^7^9|4~7~5^The first item cannot be used twice.^0^0^4^4^4~5^After item two, capacity four is worth five.^0^0^4^5^5~5^The last item raises this to seven.^0^0^4^5^7|6~11',
'Which direction enforces one use per item?','High capacity to low|Low capacity to high|Either for all inputs','Descending order prevents the current item from reading a state that already includes itself.','Maximize value for nonnegative capacity with weights [2,3,4] and values [4,5,7]. Use each item at most once and O(capacity) space.','For each capacity compare skipping with taking. Try capacity four to expose accidental repeated use.')

path('Concurrency & reliability')
lab('Atomic updates under contention','A volatile read followed by a write is still two operations. Two workers may read the same value and overwrite one another. AtomicInteger combines the update into one atomic operation. Joining both workers ensures the final read occurs after their work.','int solve(int rounds) throws InterruptedException',`
AtomicInteger total = new AtomicInteger();
Runnable job = () -> {
    for (int i = 0; i < rounds; i++) total.incrementAndGet();
};
Thread a = Thread.startVirtualThread(job);
Thread b = Thread.startVirtualThread(job);
a.join(); b.join();
return total.get();`,
'2~4~1^Start a shared counter.^0~3^One possible schedule alternates the two workers.^A → 1^B → 2~7^Both complete their second update before the read.^A → 3^B → 4|0~0~5^Launch the first worker with an empty loop.^A done~7^The second also performs no increments.^B done^0|500~1000',
'Will marking a plain int volatile make ++ atomic?','No|Yes|Only on virtual threads','Visibility and atomicity solve different problems. A read-modify-write must be protected as one operation.','Run two virtual threads, each performing rounds increments of a shared counter. Return the exact total after both finish.','Use startVirtualThread and join both handles. Repeat the test under load and explain why a passing run alone cannot prove race freedom.')
lab('Lock ordering and transfers','If two transfers acquire the same pair of locks in opposite orders, each can wait for the other forever. Always acquire accounts in ascending ID order, independent of the transfer direction. Protect validation and both writes together.','int solve(int amount) throws InterruptedException',`
class Account { int balance = 100; }
Account low = new Account(), high = new Account();
Runnable move = () -> {
    synchronized (low) {
        synchronized (high) {
            if (amount > 0 && low.balance >= amount) {
                low.balance -= amount;
                high.balance += amount;
            }
        }
    }
};
Thread a = Thread.startVirtualThread(move);
Thread b = Thread.startVirtualThread(move);
a.join(); b.join();
return low.balance;`,
'60~40~4^One worker acquires the lower ID first.^low locked^high next~7^The first debit is allowed.^40^160~6^The second finds only forty available.^60 rejected^40 left|25~50~7^The first transfer moves 25.^75^125~7^The second can also proceed.^50^150|110~100',
'What must a reverse transfer lock first?','The same lower-ID account|Its source unconditionally|The larger balance','Consistent global ordering prevents a circular wait across the two locks.','Start two concurrent attempts to move amount from account zero to one. Both start with 100. Reject nonpositive or unaffordable transfers. Return account zero’s final balance.','Protect the check and updates in the same critical section. Verify the total stays 200 after joining.')
lab('Backpressure with bounded queues','When a producer is faster than a consumer, unbounded buffering can exhaust memory. A bounded queue makes overload visible. offer reports a full buffer immediately, while put waits for space.','int solve(int arrivals)',`
var q = new ArrayBlockingQueue<Integer>(2);
int rejected = 0;
for (int i = 0; i < arrivals; i++) {
    if (!q.offer(i)) rejected++;
}
return rejected;`,
'4~2~1^Two slots are available.^empty^empty~4^The first two tasks fit.^0^1~4^Two additional submissions are rejected.^2 refused|1~0~1^Start with two slots.^empty^empty~4^One request is accepted.^0^free|7~5',
'Why could put hang in this example?','There is no consumer to free space|It drops the oldest entry|It always throws immediately','A blocking producer requires progress from a consumer. Here no one drains the queue.','Offer sequential requests to an empty two-slot buffer without a consumer. Count the rejected requests without blocking.','Test exactly two requests and one more than capacity. Decide when a real service should reject, retry or wait.')
lab('CompletableFuture recovery','An exception in a transformation completes its dependent stage exceptionally. exceptionally translates failure into a replacement value. Keep recovery narrow in real services so unexpected failures are observable.','int solve(String text)',`
var start = CompletableFuture.completedFuture(text);
var parsed = start.thenApply(Integer::parseInt);
var result = parsed.thenApply(x -> 100 / x);
return result.exceptionally(error -> -1).join();`,
'"4"~25~2^Parse the text into an integer.^4~3^The division succeeds.^100 ÷ 4^25~4^The fallback is skipped.^25|"0"~-1~2^Zero parses successfully.^0~3^Division fails.^ArithmeticException~4^Recovery supplies a normal value.^−1|"bad"~-1',
'Which stage flattens a function returning another future?','thenCompose|thenApply|join','thenCompose chains the returned completion stage. thenApply would create a nested future.','Parse a string and divide 100 by it using dependent stages. Recover to −1 for parsing or arithmetic failure.','Attach recovery after both operations. A future that is already complete can run non-async stages on the caller thread.')
lab('Suppressed exceptions on close','Try-with-resources preserves the exception from the body when close also fails. Closing failures appear as suppressed exceptions. If the body succeeds, a closing failure can become the primary error.','String solve(int mode)',`
class Resource implements AutoCloseable {
    public void close() throws IOException {
        if (mode != 0) throw new IOException("close");
    }
}
try (var r = new Resource()) {
    if (mode != 1) throw new IOException("body");
    return "ok";
} catch (IOException e) {
    return e.getMessage() + "/" + e.getSuppressed().length;
}`,
'2~body/1~7^The body throws first.^body~3^Closing also throws.^body^close~10^The closing failure is attached to the original.^body/1|1~close/0~8^The body attempts a normal return.^ok pending~3^Close fails before the return completes.^close~10^The closing failure becomes primary.^close/0|0~body/0',
'In which order are multiple resources closed?','Reverse declaration order|Declaration order|Random order','Later resources can depend on earlier ones, so the most recently opened resource closes first.','Simulate body failure in modes 0 and 2 and close failure in modes 1 and 2. Return the primary message, a slash and the suppressed count.','Use a local AutoCloseable class. Inspect getSuppressed() in the catch block.')
lab('ByteBuffer and endianness','Network protocols must agree on byte order. A buffer uses position and limit to distinguish bytes already written from bytes available for reading. flip prepares a filled region for reading without reversing its bytes.','int solve(int value)',`
var b = ByteBuffer.allocate(2);
b.order(ByteOrder.BIG_ENDIAN).putShort((short)value);
b.flip();
b.order(ByteOrder.LITTLE_ENDIAN);
return Short.toUnsignedInt(b.getShort());`,
'258~513~2^Write 0x0102 with the high byte first.^01^02~3^Reset position to zero and limit to two.^pos 0^limit 2~5^Read the same bytes as 0x0201.^512 + 1^513|1~256~2^Write one as two bytes.^00^01~5^The second byte now carries weight 256.^256|255~65280',
'Does flip reverse the bytes?','No|Yes|Only for direct buffers','flip sets the limit to the old position and resets position to zero. Byte order is independent.','Write an unsigned 16-bit value in big-endian order and read it in little-endian order. Return an unsigned integer.','Use Short.toUnsignedInt after reading. Without it, a high sign bit would yield a negative result.')
path('Backend engineering')
lab('Exact currency and rounding','Use BigDecimal constructed from decimal text to preserve the intended amount. Some divisions do not terminate in decimal representation. Specify the result scale and a rounding policy at the business boundary.','String solve(String amount)',`
BigDecimal total = new BigDecimal(amount);
BigDecimal share = total.divide(BigDecimal.valueOf(3), 2, RoundingMode.HALF_UP);
return share.toPlainString();`,
'"10.00"~3.33~1^Parse the exact decimal amount.^10.00~2^The quotient repeats and is rounded to two places.^3.333…^3.33|"11.00"~3.67~1^Use a decimal string.^11.00~2^The next digit rounds the second place up.^3.666…^3.67|"0.02"~0.01',
'Do three rounded shares always conserve the total?','No|Yes|Only for positive amounts','Three times 3.33 is 9.99. A payment ledger should distribute leftover minor units explicitly.','Return a one-third display estimate as decimal text with two places and HALF_UP rounding.','Use a string constructor and divide with explicit scale. This is a display estimate, not a final allocation.')
lab('Idempotent request processing','A timeout can make a client resend a successful request. Keep a stable request ID and apply each logical action once. A local set models this rule within one process. A durable service must commit the ID and effect together.','int solve(String ids)',`
Set<String> processed = new HashSet<>();
int credits = 0;
for (String id : ids.split(",")) {
    if (processed.add(id)) credits += 10;
}
return credits;`,
'"A,B,A"~20~4^A reaches the ledger for the first time.^A^10~4^B adds a separate credit.^A B^20~4^The repeated A has no effect.^20|"A,A,A"~10~4^Credit the first request.^10~4^Both retries use the same key.^10 unchanged|"X,Y,X,Z,Y"~30',
'What survives a process restart reliably?','A committed unique request record|A local HashSet|A thread-local variable','A database uniqueness constraint and transaction can coordinate retries across processes. A local set cannot.','Credit ten units once per distinct comma-separated request ID. Assume well-formed nonempty IDs and a single thread.','Use the return value of Set.add. For production, consider what happens if the service crashes between credit and recording the ID.')
lab('Optimistic locking & lost updates','Versioned updates compare a supplied version with the current version before applying a write. A database can implement this with UPDATE ... WHERE id = ? AND version = ?. Check the affected row count and handle conflicts explicitly.','String solve(int expected)',`
record Row(int balance, int version) {}
Row current = new Row(90, 3);
if (current.version() != expected) return "conflict";
Row next = new Row(current.balance() + 10, current.version() + 1);
return next.balance() + "/" + next.version();`,
'3~100/4~2^Read a snapshot.^90^v3~3^Expected and current versions match.^3 = 3~4^Advance the value and version together.^100^v4|2~conflict~2^A newer row already exists.^90^v3~3^The supplied version is stale.^2 ≠ 3^conflict|4~conflict',
'What should a zero-row conditional update trigger?','Handle a conflict or missing row|Assume success|Ignore the version','A stale object must be reloaded and business rules reassessed before retrying.','Model a conditional credit of ten on balance 90 at version 3. Return balance/version after a match or conflict on mismatch.','Use an immutable snapshot for this simulation. A real database comparison and update must be atomic.')
lab('Transaction boundaries & rollback','A transfer has one business outcome. Stage both changes and publish them together only when every operation succeeds. In JDBC, disable auto-commit on the connection, commit after both writes and roll back on failure.','String solve(int amount)',`
record Ledger(int a, int b) {}
Ledger saved = new Ledger(80, 20);
if (amount > 0 && amount <= saved.a()) {
    int debit = saved.a() - amount;
    int credit = saved.b() + amount;
    if (credit <= 70) saved = new Ledger(debit, credit);
}
return saved.a() + "/" + saved.b();`,
'30~50/50~2^Start from committed state.^80^20~4^Stage the debit privately.^50 pending^20~6^The receiving account stays within its limit.^50^50|60~80/20~4^Stage the debit.^20 pending~5^Credit would breach the receiving cap.^80 > 70~6^Discard both tentative changes.^80^20|90~80/20',
'What if each JDBC statement commits independently?','A debit can survive a failed credit|Rollback always undoes everything|The database automatically groups them','Auto-commit can persist the first statement before the second statement fails.','Model a transfer from 80/20. Reject nonpositive amounts, insufficient funds and a destination above 70. Return committed balances separated by a slash.','Create one replacement record after validating both effects. Test the invariant that total balance stays 100.')
lab('Keyset pagination','With a unique ascending key, a cursor can identify the last item delivered. Request the first page of keys strictly greater than that cursor. With an index, a database can seek to the cursor rather than scan a large offset.','String solve(int after)',`
var ids = List.of(2, 4, 7, 10, 12);
return ids.stream()
    .filter(id -> id > after)
    .limit(2)
    .map(String::valueOf)
    .collect(Collectors.joining(","));`,
'4~7,10~1^The source is ordered by unique ID.^2^4^7^10^12~3^Discard everything through the cursor.^7^10^12~4^Stop after two eligible rows.^7^10|9~10,12~3^The cursor itself need not exist.^10^12~4^Both remaining keys fit.^10^12|10~12',
'What if the sort field is a non-unique timestamp?','Add a unique ID tie-breaker to the cursor|Ignore tied rows|Use timestamp alone with >=','The order and cursor must identify an unambiguous position. A timestamp and ID pair can provide that order.','Return up to two IDs after a given cursor in [2,4,7,10,12], joined by commas. Return empty text if no items remain.','Use a strict comparison before limit. The in-memory demonstration scans the list. A matching database index can avoid this scan.')
lab('Time zones and daylight saving','A calendar day and a duration of 24 hours can differ. A ZonedDateTime uses local rules for plusDays. Convert the endpoints to instants when measuring elapsed time across a clock change.','long solve(String date)',`
var zone = ZoneId.of("America/New_York");
var start = LocalDate.parse(date).atStartOfDay(zone);
var end = start.plusDays(1);
return Duration.between(start.toInstant(), end.toInstant()).toHours();`,
'"2024-03-10"~23~2^Midnight starts at UTC minus five.^00:00^05:00 UTC~3^The next midnight is at UTC minus four.^00:00^04:00 UTC~4^The clock skips one hour.^23 hours|"2024-11-03"~25~2^Midnight starts at UTC minus four.^00:00^04:00 UTC~3^The next midnight is at UTC minus five.^00:00^05:00 UTC~4^An hour repeats.^25 hours|"2024-01-15"~24',
'What models a fixed elapsed 24 hours?','Duration.ofHours(24)|Period.ofDays(1) in local calendar math|Always plusDays(1)','A Duration models elapsed time. Local calendar arithmetic accounts for zone changes.','Calculate elapsed hours between two consecutive local midnights in New York for the supplied ISO date.','Use the region zone, not a fixed UTC offset. Convert both endpoints to Instant before measuring.')

path('Portfolio projects')
lab('TripSplit • settlement engine','Build a settlement plan for a trip. Compute each share in paise, then subtract it from that traveler’s payment. Positive balances are creditors and negative balances are debtors. A transfer clears at least one balance, so a two-pointer scan terminates. This deterministic plan does not guarantee the minimum number of transfers.','String solve(int[] paid)',`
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
return plan.length() == 0 ? "settled" : plan.toString();`,
'new int[]{1000,0,0}~1->0=333, 2->0=333~5^The three friends paid one thousand paise in total.^1000^0^0~10^Assign the leftover paisa to the lowest index.^334^333^333~11^Subtract each share from the payment.^+666^−333^−333~20^Friend one pays friend zero.^+333^0^−333~21^Friend two clears the final balance.^0^0^0|new int[]{50,50,50}~settled~10^The total divides equally.^50^50^50~11^All balances are zero.^0^0^0~24^No transfer is needed.^settled|new int[]{0,900,300}~0->1=400, 2->1=100',
'Which invariant should every transfer preserve?','Net balances sum to zero|All travelers pay the same amount up front|Every transfer clears two balances','Each debit has a matching credit. One transfer clears at least one side, sometimes both.','Split nonnegative payments in paise across a nonempty group. Give leftover paise to the earliest indices. Match debtors and creditors in index order. Format each payment as debtor->creditor=paise separated by a comma and space, or return settled.','Write share allocation first and test totals. Then test signed balances. Finally match the first debtor and creditor and move the smaller outstanding amount.')
lab('Campus Navigator • accessible routes','Model a campus as a weighted graph. A route through stairs can be shorter but inaccessible. Exclude disallowed edges before relaxing distances, then retain the predecessor of every improved vertex. Reconstruct the actual route from destination back to source.','String solve(boolean accessible, int liftTime)',`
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
return String.join("/", route) + " " + dist[3];`,
'false, 6~Gate/Stairs/Lab 4~4^Start at Gate. Two routes are available.^Stairs 2^Lift 6~19^The stair route reaches Lab at minute four.^Gate^Stairs^Lab~17^The lift route would reach Lab at minute seven.^7 rejected~25^Read predecessor links backwards and prepend each name.^Gate^Stairs^Lab|true, 6~Gate/Lift/Lab 7~15^Skip the stair edge at Gate.^stairs excluded~19^Only the lift can reach the upper floor.^Lift 6^Lab 7~25^Reconstruct the accessible route.^Gate^Lift^Lab|false, 1~Gate/Lift/Lab 2',
'When should accessibility restrictions be applied?','Before relaxing an edge|Only after returning the shortest path|After deleting all longer routes','The unrestricted shortest path might be inaccessible even when a valid alternative exists.','Find a fastest Gate-to-Lab route. Gate→Stairs takes 2 minutes and Stairs→Lab takes 2. Gate→Lift takes liftTime from 1 to 100 and Lift→Lab takes 1. Exclude stairs when accessible is true. Prefer stairs on a tie. Return slash-separated names, a space and total minutes.','Use records for edges and queued visits. Keep the first predecessor on equal distance. Extend the app to read rooms from a file and handle disconnected routes.')
lab('Seat booking • concurrent inventory','Build the critical section of a ticket service. Multiple callers may retry the same booking ID. The check for duplicates, the capacity test and the reservation must occur under the same lock. The winning identities can vary by schedule, while the count is predictable.','int solve(int capacity, String ids) throws InterruptedException',`
if (capacity < 0) throw new IllegalArgumentException();
class Inventory {
    final Set<String> booked = new HashSet<>();
    synchronized void reserve(String id) {
        if (booked.size() < capacity) booked.add(id);
    }
}
var inventory = new Inventory();
var workers = new ArrayList<Thread>();
for (String id : ids.split(",")) {
    workers.add(Thread.startVirtualThread(() -> inventory.reserve(id)));
}
for (Thread worker : workers) worker.join();
return inventory.booked.size();`,
'2, "A,A,B,C"~2~8^Create one shared inventory with two places.^free^free~11^One possible order lets A arrive first.^A^free~5^A retry adds no second reservation.^A^free~5^B fills the final place. C then finds capacity full.^A^B~13^Join every worker before reporting the count.^2 booked|4, "A,A,B"~2~11^Three callers compete for four seats.^A^A^B~5^A repeated ID maps to one seat.^A^B^free^free~13^All requests have completed.^2 booked|1, "X,Y,X"~1',
'Why is a concurrent set alone insufficient for this implementation?','The size check and addition can interleave|A concurrent set always allows duplicates|Threads cannot use a set','Two workers could observe the same free seat before either adds a different ID. The compound admission rule needs one atomic boundary.','Launch one virtual thread per nonempty comma-separated booking ID. Enforce a nonnegative capacity and at most one seat per ID. Wait for every worker and return the booking count.','Start with a synchronized method on one shared inventory. Repeat each scenario many times. For multiple server instances, design a database transaction with a uniqueness rule.')
const projects=course.slice(-3)
projects[0].milestones=['Reject empty groups and negative payments. Test payments near Integer.MAX_VALUE.','Write a share function and verify that the largest and smallest share differ by at most one paisa.','Replay every transfer on the original balances. Assert that all final balances are zero.','Build a command-line menu for names and expenses. Export the payment plan and document your rounding policy.']
projects[1].milestones=['Represent each corridor, lift and stair connection as an edge. Sketch the graph before writing code.','Test lift times 1, 3 and 6 with both accessibility settings. Verify the tie rule.','Remove a connection, then implement an explicit unreachable result when both routes are removed.','Read a campus map from CSV. Keep room labels separate from node IDs and print door-to-door directions.']
projects[2].milestones=['Implement a sequential reference result as the smaller of capacity and distinct IDs.','Use one shared inventory. Verify zero capacity, duplicate IDs and oversubscribed runs.','Repeat a contested run 100 times. Check counts without relying on which worker wins.','Design a persistent reservation table and explain how a unique constraint and transaction protect retries across processes.']

