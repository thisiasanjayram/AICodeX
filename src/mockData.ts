import { CinematicScene, MockPreset } from "./types";

// Import local generated images as Vite modules
import workspaceImg from "./assets/images/workspace_rgb_dark_1784088788754.jpg";
import programmerImg from "./assets/images/programmer_smiling_1784088806603.jpg";
import holographicImg from "./assets/images/holographic_code_interface_1784088822771.jpg";
import logoImg from "./assets/images/logo_reveal_screen_1784088837754.jpg";

export const CINEMATIC_SCENES: CinematicScene[] = [
  {
    id: 1,
    name: "Scene 1: The Request",
    startSec: 0,
    endSec: 6,
    title: "Opening: Modern Developer Workspace",
    subtitle: "A software engineer inputs a high-level design question.",
    description: "The video opens in a dim, futuristic room lined with glowing RGB strips. A programmer types an algorithmic request on an ultra-responsive mechanical keyboard.",
    cameraAction: "Slow dollying in towards the programmer's main screen with deep focal bokeh",
    audioCue: "Deep ambient synth swell, rapid mechanical keyboard click-clacks",
    backgroundUrl: workspaceImg,
    voiceoverText: "It starts with a challenge. In a high-pressure development environment, speed and correctness are everything."
  },
  {
    id: 2,
    name: "Scene 2: Instant Code Generation",
    startSec: 6,
    endSec: 13,
    title: "AI Synthesis & Highlighting",
    subtitle: "The Code Assistant generates optimized, color-coded answers.",
    description: "Floating neon text blocks flash on a glassmorphic dashboard. Perfectly formatted, color-coded, syntax-highlighted code streams live with complex analytical panels.",
    cameraAction: "Dynamic camera panning across floating holographic windows with neon reflections",
    audioCue: "High-tech computational digital rustles, sweeping audio chime",
    backgroundUrl: holographicImg,
    voiceoverText: "Instantly, our premium AI Code Assistant maps out the solution—generating clean, syntax-highlighted, error-free structures in real time."
  },
  {
    id: 3,
    name: "Scene 3: Optimization & Complexity",
    startSec: 13,
    endSec: 20,
    title: "Performance & Space-Time Diagnostics",
    subtitle: "Automatic profiling, optimization, and unit test compilation.",
    description: "Complexity gauges light up from red to green. Dynamic graphs overlay the terminal showing O(N log N) performance comparisons, while unit tests pass in rapid succession.",
    cameraAction: "Volumetric zoom focusing on the time/space complexity graphs and green unit test marks",
    audioCue: "Accelerating bass pulse, soft 'ding' confirmations for passing unit tests",
    backgroundUrl: holographicImg,
    voiceoverText: "More than just generation—it identifies bottlenecks, optimizes loops, displays real-time space-time complexity, and writes full test suites."
  },
  {
    id: 4,
    name: "Scene 4: Multi-Language Translation",
    startSec: 20,
    endSec: 25,
    title: "Polyglot Deployment Engine",
    subtitle: "Instant conversion between Python, Java, C++, and JavaScript.",
    description: "The code converts dynamically into multiple distinct floating language cards (Java, C++, JS, HTML/CSS). The developer smiles as a website renders seamlessly on their screen.",
    cameraAction: "3D rotate-sweep of multiple floating glass plates showing code languages, panning to the programmer's smiling reaction",
    audioCue: "Electronic swoosh transitions, light harmonic hum",
    backgroundUrl: programmerImg,
    voiceoverText: "With a single gesture, convert code between major stacks, bridging the gap from ideas to robust production deployment."
  },
  {
    id: 5,
    name: "Scene 5: Sleek Logo Reveal",
    startSec: 25,
    endSec: 30,
    title: "Outro: AI Code Assistant logo",
    subtitle: "Sleek typography reveal. Code Smarter. Build Faster.",
    description: "The workspace recedes into deep metallic darkness. Volumetric purple and cyan spotlights sweep over a polished steel badge, revealing the logo text.",
    cameraAction: "Volumetric spotlight sweeping over central metallic 3D typography, slowing to a gentle zoom",
    audioCue: "Climactic cinematic synth riser, deep resonant sub-bass drop, trailing silence",
    backgroundUrl: logoImg,
    voiceoverText: "AI Code Assistant. Code Smarter. Build Faster. Powered by Gemini."
  }
];

export const MOCK_PRESETS: MockPreset[] = [
  {
    id: "fibonacci",
    title: "⚡ Fibonacci Memoization",
    description: "Optimize an exponential O(2^N) recursive algorithm to linear O(N) using cache caching.",
    prompt: "Write a highly optimized recursive Fibonacci function with memoization, explain complexity, add tests, and convert it to Java, C++, JS, HTML.",
    language: "Python",
    solution: {
      code: `def fib_memo(n: int, memo: dict = null) -> int:
    """
    Computes the nth Fibonacci number in O(N) time 
    using a recursive approach backed by cache memoization.
    """
    if memo is None:
        memo = {}
    
    # Base cases
    if n <= 0:
        return 0
    if n == 1:
        return 1
        
    # Check if value is already computed
    if n in memo:
        return memo[n]
        
    # Compute and store in cache
    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]`,
      explanation: "### How It Works:\n1. **Base Case Guards**: Directly returns `0` for $N \\le 0$ and `1` for $N = 1$.\n2. **Memoization Cache**: Introduces an auxiliary dictionary `memo` that acts as a lookup table.\n3. **Pruned Recursion Tree**: Instead of recalculating overlapping subproblems repeatedly, it checks `n in memo`. This reduces the redundant branches of the recursion tree, collapsing the complexity from exponential to strictly linear.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      complexityExplanation: "The recursion tree is pruned such that each Fibonacci index from 0 to N is computed exactly once, taking O(N) time. The space complexity is O(N) due to the call stack depth and the dictionary caching N results.",
      buggyCode: `def fib_memo_buggy(n: int, memo: dict = {}) -> int:
    # BUG: Using a mutable default argument 'memo={}' 
    # This caches results across COMPLETELY separate calls!
    if n <= 0:
        return 0
    if n == 1:
        return 1
    if n in memo:
        return memo[n]
    memo[n] = fib_memo_buggy(n - 1, memo) + fib_memo_buggy(n - 2, memo)
    return memo[n]`,
      bugExplanation: "In Python, **default mutable arguments** (like `memo={}`) are evaluated only once at definition time. Consequently, separate invocations of `fib_memo_buggy` will share the SAME memo dictionary instance, causing incorrect state carryover or high-risk memory leaks across multiple separate user sessions.",
      bugFix: "memo = {} if memo is None else memo",
      optimizedCode: `def fib_iterative(n: int) -> int:
    # Optimized to O(1) space!
    if n <= 0: return 0
    if n == 1: return 1
    
    prev2, prev1 = 0, 1
    for _ in range(2, n + 1):
        current = prev1 + prev2
        prev2 = prev1
        prev1 = current
    return prev1`,
      optimizationExplanation: "By shifting from recursion to a simple iterative loop, we maintain linear O(N) time complexity but completely eliminate the O(N) recursion stack and memory dictionary, shrinking space complexity to constant O(1).",
      unitTests: `import unittest

class TestFibonacci(unittest.TestCase):
    def test_base_cases(self):
        self.assertEqual(fib_memo(0), 0)
        self.assertEqual(fib_memo(1), 1)

    def test_known_values(self):
        self.assertEqual(fib_memo(5), 5)
        self.assertEqual(fib_memo(10), 55)
        self.assertEqual(fib_memo(30), 832040)

    def test_large_value(self):
        # O(N) handles large integers efficiently without StackOverflow
        self.assertEqual(fib_memo(50), 12586269025)

if __name__ == '__main__':
    unittest.main()`,
      conversions: {
        python: `def fib_memo(n: int, memo: dict = None) -> int:
    if memo is None: memo = {}
    if n <= 0: return 0
    if n == 1: return 1
    if n in memo: return memo[n]
    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]`,
        java: `import java.util.HashMap;

public class Fibonacci {
    public static long fibMemo(int n) {
        return fibMemo(n, new HashMap<>());
    }

    private static long fibMemo(int n, HashMap<Integer, Long> memo) {
        if (n <= 0) return 0;
        if (n == 1) return 1;
        if (memo.containsKey(n)) return memo.get(n);
        
        long result = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
        memo.put(n, result);
        return result;
    }
}`,
        cpp: `#include <iostream>
#include <unordered_map>

class Fibonacci {
public:
    long long fibMemo(int n) {
        std::unordered_map<int, long long> memo;
        return calculate(n, memo);
    }
private:
    long long calculate(int n, std::unordered_map<int, long long>& memo) {
        if (n <= 0) return 0;
        if (n == 1) return 1;
        if (memo.find(n) != memo.end()) return memo[n];
        memo[n] = calculate(n - 1, memo) + calculate(n - 2, memo);
        return memo[n];
    }
};`,
        javascript: `function fibMemo(n, memo = {}) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    if (n in memo) return memo[n];
    
    memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    return memo[n];
}`,
        html_css: `<div class="p-6 bg-slate-900 border border-indigo-500/30 rounded-2xl shadow-xl shadow-indigo-500/10">
  <h2 class="text-xl font-bold text-white mb-2 tracking-tight">Fibonacci Sequence Generator</h2>
  <p class="text-sm text-slate-400 mb-4">Real-time linear time calculation using caching.</p>
  <div class="flex gap-2">
    <input type="number" id="fibInput" value="10" min="0" class="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
    <button onclick="calculateFib()" class="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition-colors font-medium">Generate</button>
  </div>
  <div id="fibOutput" class="mt-4 text-2xl font-mono text-cyan-400 font-bold">Output: 55</div>
</div>`
      }
    }
  },
  {
    id: "binary_search",
    title: "🔍 Binary Search algorithm",
    description: "Search an ordered list in logarithmic logarithmic O(log N) runtime split mechanics.",
    prompt: "Write an efficient binary search algorithm, explain logarithmic complexity, include tests, and translate to multiple formats.",
    language: "Python",
    solution: {
      code: `def binary_search(arr: list, target) -> int:
    """
    Searches target inside a sorted array.
    Returns index if found, else -1.
    """
    left, right = 0, len(arr) - 1
    
    while left <= right:
        # Avoid potential integer overflow
        mid = left + (right - left) // 2
        
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
            
    return -1`,
      explanation: "### Binary Search breakdown:\n1. **Divide and Conquer**: Compares the median element `arr[mid]` to the `target`.\n2. **Prune search space**: Halves the search space on each step. If `target` is greater than `mid`, search the right half (`left = mid + 1`). Otherwise, search the left half.\n3. **Integer Overflow Guard**: Uses `left + (right - left) // 2` instead of standard `(left + right) // 2` to prevent overflow errors in environments with strict memory sizing.",
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
      complexityExplanation: "With each comparison, the searchable array size is divided by 2. For an array of size N, the search completes in log2(N) steps. Space is constant O(1) since no auxiliary storage is allocated.",
      buggyCode: `def binary_search_buggy(arr: list, target) -> int:
    left, right = 0, len(arr) - 1
    while left < right: # BUG: Using '<' instead of '<='
        mid = (left + right) // 2
        if arr[mid] == target: return mid
        elif arr[mid] < target: left = mid + 1
        else: right = mid - 1
    return -1`,
      bugExplanation: "Using `while left < right` fails to evaluate the final single-element boundary subset when `left == right`. If the target resides at this exact last index, the loop terminates prematurely and erroneously returns `-1`.",
      bugFix: "while left <= right:",
      optimizedCode: `def binary_search(arr: list, target) -> int:
    # Already highly optimal at O(1) space and O(log N) time.
    # We can also leverage Python's built-in bisect library for speed:
    import bisect
    idx = bisect.bisect_left(arr, target)
    if idx < len(arr) and arr[idx] == target:
        return idx
    return -1`,
      optimizationExplanation: "Using Python's native C-optimized `bisect` module speeds up execution significantly at runtime by running at compiled speeds while maintaining standard algorithmic complexity.",
      unitTests: `import unittest

class TestBinarySearch(unittest.TestCase):
    def test_target_found(self):
        self.assertEqual(binary_search([1, 2, 3, 5, 8, 12, 19], 5), 3)
        self.assertEqual(binary_search([1, 2, 3, 5, 8, 12, 19], 1), 0)

    def test_target_not_found(self):
        self.assertEqual(binary_search([1, 2, 3, 5, 8, 12, 19], 4), -1)
        self.assertEqual(binary_search([1, 2, 3, 5, 8, 12, 19], 20), -1)

if __name__ == '__main__':
    unittest.main()`,
      conversions: {
        python: `def binary_search(arr: list, target) -> int:
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target: return mid
        elif arr[mid] < target: left = mid + 1
        else: right = mid - 1
    return -1`,
        java: `public class BinarySearch {
    public static int search(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) return mid;
            else if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
}`,
        cpp: `#include <vector>

class BinarySearch {
public:
    int search(const std::vector<int>& arr, int target) {
        int left = 0, right = arr.size() - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) return mid;
            else if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
};`,
        javascript: `function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        const mid = left + Math.floor((right - left) / 2);
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
        html_css: `<div class="p-6 bg-slate-900 border border-cyan-500/30 rounded-2xl shadow-xl shadow-cyan-500/10">
  <h2 class="text-xl font-bold text-white mb-1 tracking-tight">Binary Search Visualizer</h2>
  <div class="flex gap-1 my-3 justify-center" id="arrayContainer">
    <!-- Visual representations of cells -->
    <div class="w-10 h-10 border border-slate-700 flex items-center justify-center text-cyan-400 font-mono rounded-lg">10</div>
    <div class="w-10 h-10 border border-slate-700 flex items-center justify-center text-cyan-400 font-mono rounded-lg bg-cyan-900/30">25</div>
    <div class="w-10 h-10 border border-slate-700 flex items-center justify-center text-cyan-400 font-mono rounded-lg">45</div>
    <div class="w-10 h-10 border border-slate-700 flex items-center justify-center text-cyan-400 font-mono rounded-lg">60</div>
  </div>
  <p class="text-center text-xs text-slate-400">Current bounds: left: 0, right: 3 | mid: 1 (Target found!)</p>
</div>`
      }
    }
  },
  {
    id: "rest_api",
    title: "🌐 Rest API Router",
    description: "Construct a robust backend route with error handling, logging and speed optimizations.",
    prompt: "Create an Express REST API endpoint with middleware, error limits, validation and routing.",
    language: "JavaScript",
    solution: {
      code: `import express from 'express';
const router = express.Router();

// Mock database
const usersDb = [
  { id: 1, name: "Alice", role: "developer" },
  { id: 2, name: "Bob", role: "architect" }
];

// GET: Retrieve user with validation
router.get('/users/:id', (req, res, next) => {
  const userId = parseInt(req.params.id, 10);
  
  if (isNaN(userId)) {
    return res.status(400).json({ 
      success: false, 
      error: "Invalid user ID syntax" 
    });
  }

  const user = usersDb.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ 
      success: false, 
      error: "User not found" 
    });
  }

  res.json({ success: true, data: user });
});`,
      explanation: "### Route Architecture:\n1. **Defensive Validation**: Immediately parses and checks `isNaN(userId)` to prevent invalid queries.\n2. **HTTP Semantics**: Uses precise status codes (`400` Bad Request, `404` Not Found, `200` OK) to adhere to standard REST designs.\n3. **Centralized Error Propagation**: Employs `next()` callback for unexpected runtime errors, letting the core server middleware handle it cleanly.",
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)",
      complexityExplanation: "Database search takes constant time O(1) here since the data is a small static array. Memory consumption is constant.",
      buggyCode: `router.get('/users/:id', (req, res) => {
  // BUG: Direct params destructuring without isNaN check,
  // and using triple equals '===' on different types string vs int!
  const { id } = req.params;
  const user = usersDb.find(u => u.id === id); // Will ALWAYS return undefined!
  res.json(user);
});`,
      bugExplanation: "In Express, `req.params.id` is parsed as a **string** (e.g. `'1'`), whereas `u.id` in our database is an **integer** (e.g. `1`). The strict comparison `u.id === id` will evaluate to `false` in every single case, resulting in an empty or broken response.",
      bugFix: "const userId = parseInt(id, 10); ... find(u => u.id === userId)",
      optimizedCode: `// Optimized with a HashMap for instant O(1) lookups
const userMap = new Map(usersDb.map(u => [u.id, u]));

router.get('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  if (isNaN(userId)) {
    return res.status(400).json({ error: "Invalid ID format" });
  }
  const user = userMap.get(userId);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json({ success: true, data: user });
});`,
      optimizationExplanation: "By mapping the array to a key-value `Map` during server initialization, lookup complexity scales to O(1) rather than scanning O(N) array items linearly, optimizing speeds under massive load.",
      unitTests: `// Supertest API Suite
import request from 'supertest';
import express from 'express';

const app = express();
app.use(express.json());
app.use('/api', router);

describe('GET /users/:id', () => {
  it('should return 200 and user data for correct ID', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Alice');
  });

  it('should return 404 for missing ID', async () => {
    const res = await request(app).get('/api/users/999');
    expect(res.status).toBe(404);
  });
});`,
      conversions: {
        python: `from flask import Flask, jsonify, abort

app = Flask(__name__)
users_db = {
    1: {"name": "Alice", "role": "developer"},
    2: {"name": "Bob", "role": "architect"}
}

@app.route('/api/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    user = users_db.get(user_id)
    if not user:
        return jsonify({"success": False, "error": "User not found"}), 404
    return jsonify({"success": True, "data": user})`,
        java: `@RestController
@RequestMapping("/api")
public class UserController {
    private final Map<Integer, User> usersDb = Map.of(
        1, new User("Alice", "developer"),
        2, new User("Bob", "architect")
    );

    @GetMapping("/users/{id}")
    public ResponseEntity<?> getUser(@PathVariable("id") int id) {
        User user = usersDb.get(id);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("success", false, "error", "User not found"));
        }
        return ResponseEntity.ok(Map.of("success", true, "data", user));
    }
}`,
        cpp: `/* Using Crow CPP Framework */
#include "crow.h"

int main() {
    crow::SimpleApp app;
    std::unordered_map<int, crow::json::wvalue> usersDb = {
        {1, {{"name", "Alice"}, {"role", "developer"}}},
        {2, {{"name", "Bob"}, {"role", "architect"}}}
    };

    CROW_ROUTE(app, "/api/users/<int>")
    ([&usersDb](int id) {
        if (usersDb.find(id) == usersDb.end()) {
            crow::json::wvalue res;
            res["success"] = false;
            res["error"] = "User not found";
            return crow::response(404, res);
        }
        crow::json::wvalue res;
        res["success"] = true;
        res["data"] = usersDb[id];
        return crow::response(200, res);
    });

    app.port(18080).multithreaded().run();
}`,
        javascript: `import express from 'express';
const router = express.Router();
const usersDb = [
  { id: 1, name: "Alice", role: "developer" },
  { id: 2, name: "Bob", role: "architect" }
];

router.get('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  if (isNaN(userId)) return res.status(400).json({ error: "Invalid ID" });
  const user = usersDb.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ success: true, data: user });
});`,
        html_css: `<div class="p-6 bg-slate-900 border border-purple-500/30 rounded-2xl shadow-xl shadow-purple-500/10">
  <h2 class="text-xl font-bold text-white mb-2 tracking-tight">API Request Visualizer</h2>
  <div class="bg-slate-950 p-3 rounded-lg font-mono text-xs text-green-400 mb-3 border border-slate-800">
    <span class="text-purple-400 font-bold">GET</span> /api/users/1
  </div>
  <button onclick="sendRequest()" class="bg-purple-600 hover:bg-purple-500 text-white w-full py-2 rounded-lg transition-colors font-medium text-sm">Send Request</button>
  <div class="mt-4 p-3 bg-slate-950 rounded-lg text-xs font-mono text-slate-300 border border-slate-800">
    <pre id="apiResult">Result: { "success": true, "data": { "name": "Alice" } }</pre>
  </div>
</div>`
      }
    }
  }
];
