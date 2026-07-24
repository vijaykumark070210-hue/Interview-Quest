import Map "mo:core/Map";
import T "../types/game";

module {
  public func seedQ76to100(
    mcqMap : Map.Map<Nat, T.McqQuestion>,
    codingMap : Map.Map<Nat, T.CodingChallenge>
  ) {
    // Helper
    let io = #inputOutput;
    let ef = #errorFinding;
    let op = #outputPrediction;
    func opt(t : Text) : ?Text = ?t;
    func mcq(id:Nat,lvl:Nat,cat:Text,q:Text,a:Text,b:Text,c:Text,d:Text,ans:Text) : T.McqQuestion = {
      id; levelId=lvl; category=cat; question=q;
      options=[{id="a";text=a},{id="b";text=b},{id="c";text=c},{id="d";text=d}];
      correctOptionId=ans; points=10;
    };
    func code(id:Nat,lvl:Nat,ct:T.CodingChallengeType,title:Text,desc:Text,snippet:?Text,si:?Text,so:?Text,hint:?Text) : T.CodingChallenge = {
      id; levelId=lvl; challengeType=ct; title; description=desc;
      codeSnippet=snippet; sampleInput=si; sampleOutput=so; hint; points=10;
    };

    // ── Level 76 ──────────────────────────────────────────────────────────────
    mcqMap.add(7601, mcq(7601,76,"technical","In CAP theorem, which two properties does a CP system prioritize?","Consistency and Availability","Consistency and Partition Tolerance","Availability and Partition Tolerance","Latency and Throughput","b"));
    mcqMap.add(7602, mcq(7602,76,"technical","Which load-balancing algorithm assigns each new request to the server with the fewest active connections?","Round Robin","Least Connections","IP Hash","Random","b"));
    mcqMap.add(7603, mcq(7603,76,"aptitude","A train 150 m long passes a pole in 15 s. How long to pass a platform 300 m long?","30 s","45 s","60 s","35 s","b"));
    mcqMap.add(7604, mcq(7604,76,"hr","When asked about a weakness in an interview, the BEST approach is to:","Deny having any weaknesses","Mention a critical job skill as a weakness","Describe a real weakness and how you are improving it","Ask the interviewer the same question","c"));
    mcqMap.add(7605, mcq(7605,76,"technical","What does the 'S' in SOLID stand for?","Substitution","Single Responsibility","Static Binding","Segregation","b"));
    codingMap.add(76001, code(76001,76,io,"BFS Level Order","Print each level of a binary tree on a new line.",null,opt("3\n9 20\n15 7"),opt("9 20\n15 7"),opt("Use a queue; process level by level.")));
    codingMap.add(76002, code(76002,76,io,"Two Sum","Given an array and target, return indices of two numbers summing to target.",null,opt("[2,7,11,15] target=9"),opt("[0,1]"),opt("Use a hash map for O(n).")));
    codingMap.add(76003, code(76003,76,ef,"Fix Stack Overflow","Find the bug causing infinite recursion.",opt("int fact(int n){ return n * fact(n); }"),null,null,opt("The base case is missing.")));
    codingMap.add(76004, code(76004,76,op,"Ternary Chain","What is the output?",opt("int x=5; System.out.println(x>3 ? (x>4 ? \"A\" : \"B\") : \"C\");"),null,opt("A"),null));
    codingMap.add(76005, code(76005,76,io,"Merge Intervals","Merge all overlapping intervals in a list.",null,opt("[[1,3],[2,6],[8,10]]"),opt("[[1,6],[8,10]]"),opt("Sort by start time first.")));

    // ── Level 77 ──────────────────────────────────────────────────────────────
    mcqMap.add(7701, mcq(7701,77,"technical","Which consistency model allows reads to return stale data temporarily?","Strong Consistency","Linearizability","Eventual Consistency","Sequential Consistency","c"));
    mcqMap.add(7702, mcq(7702,77,"technical","In database sharding, 'hotspot' refers to:","A shard with high latency hardware","A shard receiving disproportionately high traffic","A shard that is geographically distant","A shard running out of disk space","b"));
    mcqMap.add(7703, mcq(7703,77,"aptitude","If 6 workers complete a job in 8 days, how many days for 4 workers?","10","12","14","16","b"));
    mcqMap.add(7704, mcq(7704,77,"hr","The STAR interview method stands for:","Skill, Task, Action, Result","Situation, Task, Action, Result","Strength, Talent, Ability, Role","Strategy, Target, Approach, Review","b"));
    mcqMap.add(7705, mcq(7705,77,"technical","Which data structure is used to implement Dijkstra's algorithm efficiently?","Stack","Queue","Min-Heap / Priority Queue","Doubly Linked List","c"));
    codingMap.add(77001, code(77001,77,io,"Dijkstra Shortest Path","Find the shortest path from source to all vertices in a weighted graph.",null,opt("5 vertices; edges: 0-1(2),0-3(6),1-3(3),1-2(1),2-4(5)"),opt("0:0 1:2 2:3 3:5 4:8"),opt("Use a min-heap.")));
    codingMap.add(77002, code(77002,77,io,"Longest Common Subsequence","Return the length of the LCS of two strings.",null,opt("ABCBDAB BDCABA"),opt("4"),opt("2D DP table.")));
    codingMap.add(77003, code(77003,77,ef,"Off-by-One Binary Search","Fix the binary search loop.",opt("while(lo < hi){ int mid=(lo+hi)/2; if(a[mid]==t) return mid; else if(a[mid]<t) lo=mid; else hi=mid-1; } return -1;"),null,null,opt("Should be lo=mid+1 to avoid infinite loop.")));
    codingMap.add(77004, code(77004,77,op,"Static Counter","What is printed?",opt("class C{ static int n=0; C(){n++;} } new C(); new C(); System.out.println(C.n);"),null,opt("2"),null));
    codingMap.add(77005, code(77005,77,io,"Valid Parentheses","Return true if brackets are correctly matched and nested.",null,opt("{[()]}"),opt("true"),opt("Use a stack.")));

    // ── Level 78 ──────────────────────────────────────────────────────────────
    mcqMap.add(7801, mcq(7801,78,"technical","The Raft consensus algorithm elects a leader via:","Proof of Work","Randomized election timeouts","Byzantine fault tolerance","Token ring passing","b"));
    mcqMap.add(7802, mcq(7802,78,"technical","Which caching strategy writes data to cache and database simultaneously?","Write-Through","Write-Back","Write-Around","Read-Through","a"));
    mcqMap.add(7803, mcq(7803,78,"aptitude","A number is increased by 20% then decreased by 20%. Net change?","No change","4% decrease","4% increase","2% decrease","b"));
    mcqMap.add(7804, mcq(7804,78,"hr","You disagree with your manager's decision. Best action:","Ignore it and do your own thing","Escalate immediately to senior management","Raise your concern respectfully with data, then support the final decision","Complain to colleagues","c"));
    mcqMap.add(7805, mcq(7805,78,"technical","Time complexity of the Floyd-Warshall all-pairs shortest path algorithm?","O(V²)","O(V³)","O(E log V)","O(VE)","b"));
    codingMap.add(78001, code(78001,78,io,"0/1 Knapsack","Maximize value without exceeding weight capacity.",null,opt("capacity=5 weights=[2,3,4] values=[3,4,5]"),opt("7"),opt("2D DP: dp[i][w].")));
    codingMap.add(78002, code(78002,78,io,"Detect Cycle in Directed Graph","Return true if the graph has a cycle.",null,opt("4 nodes; edges: 0->1,1->2,2->0,3->2"),opt("true"),opt("DFS + recursion stack.")));
    codingMap.add(78003, code(78003,78,ef,"Null Pointer","Find the bug.",opt("String s = null; if(s.equals(\"hello\")) System.out.println(\"yes\");"),null,null,opt("Check s != null before calling equals.")));
    codingMap.add(78004, code(78004,78,op,"Integer Overflow","What is printed in Java?",opt("int x = Integer.MAX_VALUE; System.out.println(x + 1);"),null,opt("-2147483648"),null));
    codingMap.add(78005, code(78005,78,io,"Topological Sort","Return a valid topological ordering of a DAG.",null,opt("6 nodes; edges: 5->2,5->0,4->0,4->1,2->3,3->1"),opt("5 4 2 3 1 0"),opt("Use DFS or Kahn's algorithm.")));

    // ── Level 79 ──────────────────────────────────────────────────────────────
    mcqMap.add(7901, mcq(7901,79,"technical","Which HTTP status code indicates a resource has been permanently moved?","301","302","303","307","a"));
    mcqMap.add(7902, mcq(7902,79,"technical","In consistent hashing, adding a node primarily affects:","All keys","Keys on one adjacent node","Keys on all nodes evenly","No existing keys","b"));
    mcqMap.add(7903, mcq(7903,79,"aptitude","Pipes A and B fill a tank in 10h and 15h. Together they fill in?","5h","6h","7h","8h","b"));
    mcqMap.add(7904, mcq(7904,79,"hr","Describe a time you handled a difficult team member.","Say you've never had such an experience","Use STAR to describe the situation, your action, and the positive result","Blame the team member","Avoid giving specific examples","b"));
    mcqMap.add(7905, mcq(7905,79,"technical","P vs NP: A problem is in NP if:","It can be solved in polynomial time","A solution can be verified in polynomial time","It cannot be solved at all","It requires exponential space","b"));
    codingMap.add(79001, code(79001,79,io,"LRU Cache","Implement get and put with O(1) average time.",null,opt("capacity=2; put(1,1) put(2,2) get(1) put(3,3) get(2)"),opt("1 -1"),opt("Use HashMap + doubly linked list.")));
    codingMap.add(79002, code(79002,79,io,"Word Break","Can s be segmented into dictionary words?",null,opt("s=\"leetcode\" dict=[\"leet\",\"code\"]"),opt("true"),opt("DP with boolean array.")));
    codingMap.add(79003, code(79003,79,ef,"Missing Return","Fix the method.",opt("int max(int a,int b){ if(a>b) return a; }"),null,null,opt("Add else return b.")));
    codingMap.add(79004, code(79004,79,op,"String Pool","Output of ==  vs equals?",opt("String a=\"hello\"; String b=\"hello\"; System.out.println(a==b); System.out.println(a.equals(b));"),null,opt("true\ntrue"),null));
    codingMap.add(79005, code(79005,79,io,"Matrix Chain Multiplication","Find minimum scalar multiplications.",null,opt("dims=[10,30,5,60]"),opt("27000"),opt("DP: dp[i][j] = min cost.")));

    // ── Level 80 ──────────────────────────────────────────────────────────────
    mcqMap.add(8001, mcq(8001,80,"technical","Which design pattern defines a skeleton algorithm, deferring some steps to subclasses?","Strategy","Template Method","Observer","Decorator","b"));
    mcqMap.add(8002, mcq(8002,80,"technical","In a microservices architecture, the API Gateway pattern is responsible for:","Database sharding","Service-to-service communication routing and aggregation","Running background jobs","Caching static files","b"));
    mcqMap.add(8003, mcq(8003,80,"aptitude","The sum of three consecutive odd numbers is 51. Largest number?","15","17","19","21","c"));
    mcqMap.add(8004, mcq(8004,80,"hr","You are assigned more work than you can complete. Best response:","Work overtime every day silently","Immediately refuse all extra tasks","Communicate workload to manager and propose prioritization","Do random tasks and hope for the best","c"));
    mcqMap.add(8005, mcq(8005,80,"technical","Which algorithm finds strongly connected components in O(V+E)?","Prim's","Kruskal's","Kosaraju's","Bellman-Ford","c"));
    codingMap.add(80001, code(80001,80,io,"Trapping Rain Water","Compute water trapped between bars.",null,opt("[0,1,0,2,1,0,1,3,2,1,2,1]"),opt("6"),opt("Two-pointer approach.")));
    codingMap.add(80002, code(80002,80,io,"Serialize/Deserialize BST","Convert BST to string and back.",null,opt("BST: 4 2 6 1 3 5 7"),opt("Same BST restored"),opt("Use preorder traversal.")));
    codingMap.add(80003, code(80003,80,ef,"Concurrent Modification","Find the bug.",opt("for(String s : list){ if(s.equals(\"x\")) list.remove(s); }"),null,null,opt("Use Iterator.remove() or removeIf().")));
    codingMap.add(80004, code(80004,80,op,"Auto-unboxing NPE","What happens?",opt("Integer i = null; int x = i; System.out.println(x);"),null,opt("NullPointerException"),null));
    codingMap.add(80005, code(80005,80,io,"Alien Dictionary","Given sorted alien words, find character order.",null,opt("[\"wrt\",\"wrf\",\"er\",\"ett\",\"rftt\"]"),opt("wertf"),opt("Build a graph from adjacent word pairs.")));

    // ── Level 81 ──────────────────────────────────────────────────────────────
    mcqMap.add(8101, mcq(8101,81,"technical","What is the time complexity of building a heap from n elements?","O(n log n)","O(n)","O(log n)","O(n²)","b"));
    mcqMap.add(8102, mcq(8102,81,"technical","The Two-Phase Commit (2PC) protocol guarantees:","High availability","Distributed atomicity","Low latency","Eventual consistency","b"));
    mcqMap.add(8103, mcq(8103,81,"aptitude","A boat goes 30 km upstream in 6h and 30 km downstream in 3h. Speed of stream?","2.5 km/h","5 km/h","7.5 km/h","10 km/h","b"));
    mcqMap.add(8104, mcq(8104,81,"hr","How do you prioritize tasks when everything seems urgent?","Do tasks randomly","Use Eisenhower matrix or MoSCoW method; communicate with stakeholders","Ask a colleague to decide for you","Ignore lower-level tasks permanently","b"));
    mcqMap.add(8105, mcq(8105,81,"technical","Which NP-hard problem asks for the shortest route visiting all cities exactly once?","Graph Coloring","Travelling Salesman Problem","Bin Packing","Subset Sum","b"));
    codingMap.add(81001, code(81001,81,io,"Minimum Spanning Tree","Find MST weight using Kruskal's algorithm.",null,opt("4 nodes; edges: 0-1(10),0-2(6),0-3(5),1-3(15),2-3(4)"),opt("19"),opt("Sort edges; use Union-Find.")));
    codingMap.add(81002, code(81002,81,io,"Palindrome Partitioning","Return all ways to partition s so each part is a palindrome.",null,opt("\"aab\""),opt("[[a,a,b],[aa,b]]"),opt("Backtracking + DP for palindrome check.")));
    codingMap.add(81003, code(81003,81,ef,"Dangling Else","Which if does the else bind to?",opt("if(a>0) if(b>0) x=1; else x=2;"),null,null,opt("Else binds to the inner if. Use braces for clarity.")));
    codingMap.add(81004, code(81004,81,op,"Bit Shift","What is the output?",opt("System.out.println(1 << 10);"),null,opt("1024"),null));
    codingMap.add(81005, code(81005,81,io,"Largest Rectangle in Histogram","Find the largest rectangle area.",null,opt("[2,1,5,6,2,3]"),opt("10"),opt("Use a monotonic stack.")));

    // ── Level 82 ──────────────────────────────────────────────────────────────
    mcqMap.add(8201, mcq(8201,82,"technical","Which pattern ensures only one instance of a class exists system-wide?","Factory","Prototype","Singleton","Builder","c"));
    mcqMap.add(8202, mcq(8202,82,"technical","In distributed systems, a 'split-brain' scenario occurs when:","CPU cores disagree on cache values","Two partitions each believe they are the primary","A database runs out of connections","Writes are faster than reads","b"));
    mcqMap.add(8203, mcq(8203,82,"aptitude","Find the odd one out: 2, 5, 10, 17, 26, 37, 50, 64","26","37","50","64","d"));
    mcqMap.add(8204, mcq(8204,82,"hr","A project you lead is falling behind schedule. What do you do?","Hide the delay until it becomes critical","Proactively inform stakeholders, reassess scope/resources, propose a revised plan","Blame team members publicly","Extend deadlines without informing anyone","b"));
    mcqMap.add(8205, mcq(8205,82,"technical","What is the space complexity of merge sort?","O(1)","O(log n)","O(n)","O(n log n)","c"));
    codingMap.add(82001, code(82001,82,io,"Median of Data Stream","Design a structure to return the median after each insertion.",null,opt("5 1 6 2 4"),opt("5.0 3.0 5.0 3.5 4.0"),opt("Two heaps: max-heap for lower half, min-heap for upper half.")));
    codingMap.add(82002, code(82002,82,io,"Count Inversions","Count pairs (i,j) where i<j and arr[i]>arr[j].",null,opt("[2,4,1,3,5]"),opt("3"),opt("Modified merge sort.")));
    codingMap.add(82003, code(82003,82,ef,"Wrong Equals Override","Find the bug.",opt("class P{ int x; boolean equals(P o){ return x==o.x; } }"),null,null,opt("Should override equals(Object o) not equals(P o).")));
    codingMap.add(82004, code(82004,82,op,"Short-circuit OR","What is the output?",opt("int x=0; boolean r = (x==0)||(++x>0); System.out.println(x);"),null,opt("0"),null));
    codingMap.add(82005, code(82005,82,io,"Sudoku Validator","Check if a 9×9 board is valid.",null,opt("A standard partially filled sudoku board"),opt("true or false"),opt("Check rows, columns, and 3×3 boxes.")));

    // ── Level 83 ──────────────────────────────────────────────────────────────
    mcqMap.add(8301, mcq(8301,83,"technical","In the CAP theorem, a system choosing AP will:","Refuse writes during partition","Return possibly stale data during partition","Throw errors on any partition","Queue all requests indefinitely","b"));
    mcqMap.add(8302, mcq(8302,83,"technical","Which index type is best for range queries in relational databases?","Hash Index","Full-Text Index","B-Tree Index","Bitmap Index","c"));
    mcqMap.add(8303, mcq(8303,83,"aptitude","A clock shows 3:15. Angle between hands?","0°","7.5°","15°","22.5°","b"));
    mcqMap.add(8304, mcq(8304,83,"hr","You receive harsh criticism from a senior colleague. Best response:","Get defensive and argue","Thank them, reflect on the feedback, and implement valid improvements","Ignore the feedback entirely","Complain to HR immediately","b"));
    mcqMap.add(8305, mcq(8305,83,"technical","Which theorem states that no distributed system can simultaneously guarantee consistency, availability, and partition tolerance?","Brewer's (CAP) Theorem","Amdahl's Law","Cook's Theorem","Church-Turing Thesis","a"));
    codingMap.add(83001, code(83001,83,io,"Sliding Window Maximum","Return max of every window of size k.",null,opt("[1,3,-1,-3,5,3,6,7] k=3"),opt("[3,3,5,5,6,7]"),opt("Use a deque.")));
    codingMap.add(83002, code(83002,83,io,"Course Schedule II","Return a valid order to finish all courses given prerequisites.",null,opt("4 courses; prerequisites: [[1,0],[2,0],[3,1],[3,2]]"),opt("[0,1,2,3] or [0,2,1,3]"),opt("Topological sort.")));
    codingMap.add(83003, code(83003,83,ef,"Thread Safety","Identify the concurrency bug.",opt("class Counter{ int c=0; void inc(){ c++; } }"),null,null,opt("c++ is not atomic; use AtomicInteger or synchronized.")));
    codingMap.add(83004, code(83004,83,op,"Char Arithmetic","What is printed?",opt("char c = 'A'; c += 1; System.out.println(c);"),null,opt("B"),null));
    codingMap.add(83005, code(83005,83,io,"N-Queens","Place N queens on an N×N board with no two attacking.",null,opt("N=4"),opt("[[.Q..,...Q,Q...,..Q.],[..Q.,Q...,...Q,.Q..]]"),opt("Backtracking.")));

    // ── Level 84 ──────────────────────────────────────────────────────────────
    mcqMap.add(8401, mcq(8401,84,"technical","What does 'idempotent' mean in REST API design?","The endpoint is secure","Multiple identical requests produce the same result as a single request","The response is cached","The request body is optional","b"));
    mcqMap.add(8402, mcq(8402,84,"technical","In a B-Tree of order m, each node has at most:","m children","m-1 children","2m children","m/2 children","a"));
    mcqMap.add(8403, mcq(8403,84,"aptitude","If 40% of a number is 120, what is 75% of the number?","200","225","250","275","b"));
    mcqMap.add(8404, mcq(8404,84,"hr","How do you handle competing deadlines from two different managers?","Pick one and ignore the other","Work on the harder one","Communicate with both managers to align priorities; escalate if unresolved","Guess which is more important","c"));
    mcqMap.add(8405, mcq(8405,84,"technical","Which algorithmic technique is used in the Bellman-Ford algorithm?","Greedy","Divide and Conquer","Dynamic Programming (relaxation)","Backtracking","c"));
    codingMap.add(84001, code(84001,84,io,"Regular Expression Matching","Implement regex matching with '.' and '*'.",null,opt("s=\"aab\" p=\"c*a*b\""),opt("true"),opt("DP 2D table.")));
    codingMap.add(84002, code(84002,84,io,"Minimum Edit Distance","Find minimum operations to convert word1 to word2.",null,opt("horse ros"),opt("3"),opt("DP: Levenshtein distance.")));
    codingMap.add(84003, code(84003,84,ef,"Infinite Loop","Find the bug.",opt("int i=10; while(i>0){ System.out.println(i); i=i+1; }"),null,null,opt("Should be i-- or i=i-1.")));
    codingMap.add(84004, code(84004,84,op,"instanceof Check","What is the output?",opt("Object o = \"hello\"; System.out.println(o instanceof String); System.out.println(o instanceof Integer);"),null,opt("true\nfalse"),null));
    codingMap.add(84005, code(84005,84,io,"Longest Palindromic Substring","Return the longest palindromic substring.",null,opt("\"babad\""),opt("\"bab\" or \"aba\""),opt("Expand around center or DP.")));

    // ── Level 85 ──────────────────────────────────────────────────────────────
    mcqMap.add(8501, mcq(8501,85,"technical","The Observer pattern is best used when:","You need exactly one instance","Object changes should notify dependents automatically","You want to add behavior without inheritance","You need to convert interface to another","b"));
    mcqMap.add(8502, mcq(8502,85,"technical","Bloom filters can produce:","False negatives only","False positives only","Both false positives and negatives","Neither; they are exact","b"));
    mcqMap.add(8503, mcq(8503,85,"aptitude","Speed of A:B = 3:4. In a race of 100 m, how far is B from finish when A finishes?","25 m","33 m","20 m","15 m","a"));
    mcqMap.add(8504, mcq(8504,85,"hr","What motivates you most at work?","Salary only","Learning, impact, and solving challenging problems","Avoiding difficult tasks","Praise from management daily","b"));
    mcqMap.add(8505, mcq(8505,85,"technical","Which sorting algorithm has the best worst-case time complexity?","Quick Sort","Merge Sort","Heap Sort","Both Merge Sort and Heap Sort","d"));
    codingMap.add(85001, code(85001,85,io,"Word Ladder","Find shortest transformation from beginWord to endWord.",null,opt("beginWord=hit endWord=cog wordList=[hot,dot,dog,lot,log,cog]"),opt("5"),opt("BFS; change one letter at a time.")));
    codingMap.add(85002, code(85002,85,io,"Burst Balloons","Maximize coins collected by bursting balloons.",null,opt("[3,1,5,8]"),opt("167"),opt("Interval DP.")));
    codingMap.add(85003, code(85003,85,ef,"Array Index","Find the runtime error.",opt("int[] a={1,2,3}; for(int i=0;i<=a.length;i++) System.out.println(a[i]);"),null,null,opt("Should be i < a.length.")));
    codingMap.add(85004, code(85004,85,op,"String Immutability","What is printed?",opt("String s=\"hello\"; s.toUpperCase(); System.out.println(s);"),null,opt("hello"),null));
    codingMap.add(85005, code(85005,85,io,"Decode Ways","Count ways to decode a digit string to letters.",null,opt("\"226\""),opt("3"),opt("DP: single and double digit transitions.")));

    // ── Level 86 ──────────────────────────────────────────────────────────────
    mcqMap.add(8601, mcq(8601,86,"technical","In distributed caching, 'cache stampede' means:","Cache runs out of memory","Many concurrent requests for the same expired key hit the database","Cache is invalidated on every write","Cache server crashes","b"));
    mcqMap.add(8602, mcq(8602,86,"technical","Which data structure allows O(1) average insert and lookup?","Balanced BST","Hash Table","Skip List","Trie","b"));
    mcqMap.add(8603, mcq(8603,86,"aptitude","What is 15% of 15% of 1000?","22.5","2.25","225","150","a"));
    mcqMap.add(8604, mcq(8604,86,"hr","How do you approach learning a new technology your team needs?","Wait for formal training","Self-study via docs, build a small project, share learnings with the team","Ask a colleague to do it for you","Avoid projects requiring the new tech","b"));
    mcqMap.add(8605, mcq(8605,86,"technical","What is the purpose of a circuit breaker pattern in microservices?","Encrypt service traffic","Prevent cascading failures by stopping calls to a failing service","Load balance traffic","Auto-scale containers","b"));
    codingMap.add(86001, code(86001,86,io,"Implement Trie","Insert, search, and startsWith operations.",null,opt("insert(apple) search(apple) search(app) startsWith(app)"),opt("true false true"),opt("Node class with children map and isEnd flag.")));
    codingMap.add(86002, code(86002,86,io,"Partition Equal Subset Sum","Can the array be partitioned into two equal-sum subsets?",null,opt("[1,5,11,5]"),opt("true"),opt("0/1 Knapsack DP.")));
    codingMap.add(86003, code(86003,86,ef,"Wrong Recursion Base","Fix the Fibonacci.",opt("int fib(int n){ if(n==0) return 1; return fib(n-1)+fib(n-2); }"),null,null,opt("Base cases: n==0 → 0, n==1 → 1.")));
    codingMap.add(86004, code(86004,86,op,"Array Reference","What is printed?",opt("int[] a={1,2,3}; int[] b=a; b[0]=99; System.out.println(a[0]);"),null,opt("99"),null));
    codingMap.add(86005, code(86005,86,io,"Minimum Window Substring","Smallest window in s containing all chars of t.",null,opt("s=ADOBECODEBANC t=ABC"),opt("BANC"),opt("Sliding window with char frequency map.")));

    // ── Level 87 ──────────────────────────────────────────────────────────────
    mcqMap.add(8701, mcq(8701,87,"technical","Vector clocks in distributed systems are used to:","Measure latency","Track causality of events","Elect a leader","Balance load","b"));
    mcqMap.add(8702, mcq(8702,87,"technical","Which type of JOIN returns all rows from both tables, matched where possible?","INNER JOIN","LEFT JOIN","RIGHT JOIN","FULL OUTER JOIN","d"));
    mcqMap.add(8703, mcq(8703,87,"aptitude","A 20% profit on cost price equals what profit % on selling price?","16.67%","20%","25%","18%","a"));
    mcqMap.add(8704, mcq(8704,87,"hr","Describe a time you showed leadership without formal authority.","Say you always wait for authority","Give a STAR example of influencing peers toward a goal","Claim leadership isn't relevant to you","Say you always lead formally","b"));
    mcqMap.add(8705, mcq(8705,87,"technical","Amortized O(1) insertion is a property of which data structure?","Linked List","Sorted Array","Dynamic Array (ArrayList)","Hash Map","c"));
    codingMap.add(87001, code(87001,87,io,"Segment Tree Range Sum","Build a segment tree and answer range sum queries.",null,opt("[1,3,5,7,9,11] query(1,3)"),opt("15"),opt("Build recursively; query/update in O(log n).")));
    codingMap.add(87002, code(87002,87,io,"Longest Increasing Subsequence","Return the length of the LIS.",null,opt("[10,9,2,5,3,7,101,18]"),opt("4"),opt("DP O(n²) or patience sorting O(n log n).")));
    codingMap.add(87003, code(87003,87,ef,"Deadlock Simulation","Identify the deadlock risk.",opt("synchronized(A){ synchronized(B){} } // thread 1\nsynchronized(B){ synchronized(A){} } // thread 2"),null,null,opt("Always acquire locks in the same order.")));
    codingMap.add(87004, code(87004,87,op,"Varargs","What is printed?",opt("static int sum(int... n){ int s=0; for(int x:n) s+=x; return s; } System.out.println(sum(1,2,3));"),null,opt("6"),null));
    codingMap.add(87005, code(87005,87,io,"Binary Tree Maximum Path Sum","Find the maximum path sum in a binary tree.",null,opt("[-10,9,20,null,null,15,7]"),opt("42"),opt("DFS; track max at each node.")));

    // ── Level 88 ──────────────────────────────────────────────────────────────
    mcqMap.add(8801, mcq(8801,88,"technical","The Command design pattern is primarily used to:","Reduce subclass proliferation","Encapsulate requests as objects for queuing/undo","Provide simplified interface to subsystem","Share object state flyweight style","b"));
    mcqMap.add(8802, mcq(8802,88,"technical","Which consistency level in Cassandra requires acknowledgement from a majority of replicas?","ONE","ANY","QUORUM","ALL","c"));
    mcqMap.add(8803, mcq(8803,88,"aptitude","Probability of two heads when flipping a fair coin twice?","1/2","1/4","3/4","1/3","b"));
    mcqMap.add(8804, mcq(8804,88,"hr","How do you give constructive feedback to a peer?","Only praise, no criticism","Be vague to avoid conflict","Be specific, timely, focus on behavior not person, suggest improvements","Give feedback only when asked","c"));
    mcqMap.add(8805, mcq(8805,88,"technical","Which algorithm is used in network routing to find the shortest path in a graph with negative edge weights?","Dijkstra's","A*","Bellman-Ford","Floyd-Warshall","c"));
    codingMap.add(88001, code(88001,88,io,"Minimum Cost to Connect Ropes","Connect ropes with minimum total cost.",null,opt("[4,3,2,6]"),opt("29"),opt("Use a min-heap; always combine two smallest.")));
    codingMap.add(88002, code(88002,88,io,"Unique Paths with Obstacles","Count paths in m×n grid with blocked cells.",null,opt("3x3 grid; obstacle at (1,1)"),opt("2"),opt("DP; set blocked cells to 0.")));
    codingMap.add(88003, code(88003,88,ef,"ClassCast","Find the runtime error.",opt("Object x = Integer.valueOf(5); String s = (String) x;"),null,null,opt("Cannot cast Integer to String; use x.toString().")));
    codingMap.add(88004, code(88004,88,op,"Finally Block","What is the return value?",opt("int f(){ try{ return 1; } finally{ return 2; } }"),null,opt("2"),null));
    codingMap.add(88005, code(88005,88,io,"Serialize Binary Tree","Serialize and deserialize a binary tree.",null,opt("Tree: 1 2 3 null null 4 5"),opt("Same tree restored"),opt("Use preorder with null markers.")));

    // ── Level 89 ──────────────────────────────────────────────────────────────
    mcqMap.add(8901, mcq(8901,89,"technical","Which HTTP method is idempotent but NOT safe?","GET","HEAD","PUT","DELETE","c"));
    mcqMap.add(8902, mcq(8902,89,"technical","In graph theory, an Eulerian circuit requires every vertex to have:","Even degree","Odd degree","Degree ≥ 2","Degree = 2","a"));
    mcqMap.add(8903, mcq(8903,89,"aptitude","The ages of A and B are in ratio 5:3. After 6 years ratio is 7:5. Age of B now?","9","10","12","15","a"));
    mcqMap.add(8904, mcq(8904,89,"hr","A stakeholder requests a feature outside the project scope. How do you respond?","Implement it immediately to keep them happy","Refuse without explanation","Acknowledge the request, explain impact on scope/timeline, escalate to PM","Ignore the request","c"));
    mcqMap.add(8905, mcq(8905,89,"technical","Splay trees are self-adjusting BSTs that move recently accessed elements to:","The leftmost position","The root","The rightmost position","A separate cache","b"));
    codingMap.add(89001, code(89001,89,io,"Alien Sort Checker","Given alien language ordering, check if words are sorted.",null,opt("order=hlabcdefgijkmnopqrstuvwxyz words=[hello,leetcode]"),opt("true"),opt("Map each char to rank.")));
    codingMap.add(89002, code(89002,89,io,"Gas Station","Find starting station to complete a circuit.",null,opt("gas=[1,2,3,4,5] cost=[3,4,5,1,2]"),opt("3"),opt("Greedy; track total and current gas.")));
    codingMap.add(89003, code(89003,89,ef,"Stack Underflow","Find the bug.",opt("Deque<Integer> s = new ArrayDeque<>(); s.pop();"),null,null,opt("Stack is empty; check isEmpty() before pop.")));
    codingMap.add(89004, code(89004,89,op,"Default Constructor","What is printed?",opt("class A{ int x; } A a=new A(); System.out.println(a.x);"),null,opt("0"),null));
    codingMap.add(89005, code(89005,89,io,"Maximum Flow","Find max flow from source to sink (Ford-Fulkerson).",null,opt("6 nodes; edges and capacities given"),opt("23"),opt("BFS to find augmenting paths.")));

    // ── Level 90 ──────────────────────────────────────────────────────────────
    mcqMap.add(9001, mcq(9001,90,"technical","Which design pattern allows incompatible interfaces to work together?","Bridge","Adapter","Facade","Composite","b"));
    mcqMap.add(9002, mcq(9002,90,"technical","In columnar databases, data is stored by column because:","It uses less memory","Column scans for analytics are faster","Writes are faster","It avoids schema design","b"));
    mcqMap.add(9003, mcq(9003,90,"aptitude","Find the next: 1, 4, 9, 16, 25, ?","36","49","30","34","a"));
    mcqMap.add(9004, mcq(9004,90,"hr","How do you ensure a remote team stays aligned?","Weekly stand-ups, async updates, shared roadmap, clear ownership","Daily 3-hour video calls","Leave communication to chance","Only communicate when there are problems","a"));
    mcqMap.add(9005, mcq(9005,90,"technical","The Flyweight pattern reduces memory usage by:","Compressing objects","Sharing common state among many fine-grained objects","Lazily initializing objects","Pooling threads","b"));
    codingMap.add(90001, code(90001,90,io,"Number of Islands","Count connected components of '1's in a grid.",null,opt("[[1,1,0,0],[1,1,0,1],[0,0,0,1],[0,0,0,1]]"),opt("2"),opt("BFS or DFS from each unvisited '1'.")));
    codingMap.add(90002, code(90002,90,io,"Skyline Problem","Compute the skyline of buildings.",null,opt("[[2,9,10],[3,7,15],[5,12,12]]"),opt("[[2,10],[3,15],[7,12],[12,0]]"),opt("Use a max-heap of active buildings.")));
    codingMap.add(90003, code(90003,90,ef,"Generic Wildcard","Fix the compile error.",opt("List<Integer> nums = new ArrayList<>(); List<Number> ns = nums;"),null,null,opt("Use List<? extends Number> ns = nums;")));
    codingMap.add(90004, code(90004,90,op,"Lazy Evaluation","What is printed?",opt("boolean x=true; boolean y=(x=false)||true; System.out.println(x);"),null,opt("false"),null));
    codingMap.add(90005, code(90005,90,io,"Recover BST","Two nodes of a BST are swapped; fix the BST.",null,opt("BST with nodes 3,5,1,6 where 3 and 5 are swapped"),opt("Corrected BST"),opt("Inorder traversal; find two out-of-order nodes.")));

    // ── Level 91 ──────────────────────────────────────────────────────────────
    mcqMap.add(9101, mcq(9101,91,"technical","Which protocol does gRPC use for transport?","WebSocket","HTTP/1.1","HTTP/2","UDP","c"));
    mcqMap.add(9102, mcq(9102,91,"technical","In OAuth 2.0, the 'access token' is used to:","Authenticate the user's identity","Authorize resource access on behalf of the user","Refresh the session","Encrypt the payload","b"));
    mcqMap.add(9103, mcq(9103,91,"aptitude","Two dice are thrown. Probability sum is 7?","5/36","6/36","7/36","1/6","b"));
    mcqMap.add(9104, mcq(9104,91,"hr","You made a mistake that affected the team. Best course of action?","Blame external factors","Acknowledge it quickly, explain impact, fix it, and share the lesson learned","Stay silent and hope no one notices","Deflect responsibility to a tool or process","b"));
    mcqMap.add(9105, mcq(9105,91,"technical","Which traversal of a BST yields elements in sorted order?","Preorder","Postorder","Inorder","Level-order","c"));
    codingMap.add(91001, code(91001,91,io,"Longest Subarray Sum K","Find length of longest subarray with sum K.",null,opt("[1,2,3,1,1,1,1] K=6"),opt("4"),opt("Prefix sum + hash map.")));
    codingMap.add(91002, code(91002,91,io,"Reconstruct Itinerary","Reconstruct flight itinerary using all tickets.",null,opt("[[MUC,LHR],[JFK,MUC],[SFO,SJC],[LHR,SFO]]"),opt("[JFK,MUC,LHR,SFO,SJC]"),opt("Hierholzer's algorithm for Eulerian path.")));
    codingMap.add(91003, code(91003,91,ef,"Integer Division","Fix the precision loss.",opt("int a=5,b=2; double r=a/b; System.out.println(r);"),null,null,opt("Cast to double first: (double)a/b.")));
    codingMap.add(91004, code(91004,91,op,"HashCode Contract","What is printed?",opt("String a=\"fly\"; String b=\"fly\"; System.out.println(a.hashCode()==b.hashCode());"),null,opt("true"),null));
    codingMap.add(91005, code(91005,91,io,"Jump Game II","Minimum jumps to reach the last index.",null,opt("[2,3,1,1,4]"),opt("2"),opt("Greedy; track furthest reach.")));

    // ── Level 92 ──────────────────────────────────────────────────────────────
    mcqMap.add(9201, mcq(9201,92,"technical","Which consistency model guarantees that reads always reflect the latest write?","Causal Consistency","Eventual Consistency","Strong/Strict Consistency","Read-Your-Writes","c"));
    mcqMap.add(9202, mcq(9202,92,"technical","In CQRS, the 'Command' side is responsible for:","Returning query results","Handling writes that change state","Caching read projections","Routing network traffic","b"));
    mcqMap.add(9203, mcq(9203,92,"aptitude","Simple interest on ₹1200 at 10% per annum for 3 years?","₹360","₹480","₹320","₹400","a"));
    mcqMap.add(9204, mcq(9204,92,"hr","How do you handle failure of a personal project you cared about?","Blame others","Reflect on lessons, document what went wrong, apply learnings to future work","Give up on ambitious projects","Avoid telling anyone","b"));
    mcqMap.add(9205, mcq(9205,92,"technical","Which algorithm can detect negative weight cycles in a graph?","Dijkstra","Prim's","Bellman-Ford","BFS","c"));
    codingMap.add(92001, code(92001,92,io,"Subarrays with K Distinct","Count subarrays with exactly K distinct integers.",null,opt("[1,2,1,2,3] K=2"),opt("7"),opt("atMost(K) - atMost(K-1).")));
    codingMap.add(92002, code(92002,92,io,"Binary Tree Right Side View","Return values visible from the right side.",null,opt("[1,2,3,null,5,null,4]"),opt("[1,3,4]"),opt("BFS; pick last node of each level.")));
    codingMap.add(92003, code(92003,92,ef,"Floating Point","Find the precision issue.",opt("double a=0.1+0.2; if(a==0.3) System.out.println(\"equal\"); else System.out.println(\"not equal\");"),null,null,opt("Floating point imprecision; use Math.abs(a-0.3)<1e-9.")));
    codingMap.add(92004, code(92004,92,op,"Enum Ordinal","What is printed?",opt("enum Day{MON,TUE,WED} System.out.println(Day.WED.ordinal());"),null,opt("2"),null));
    codingMap.add(92005, code(92005,92,io,"Implement LFU Cache","Least Frequently Used cache with O(1) operations.",null,opt("capacity=2; put(1,1) put(2,2) get(1) put(3,3) get(2) get(3)"),opt("1 -1 3"),opt("Use two hash maps + min-frequency tracker.")));

    // ── Level 93 ──────────────────────────────────────────────────────────────
    mcqMap.add(9301, mcq(9301,93,"technical","Event Sourcing stores application state as:","The current snapshot only","An append-only log of all events","A materialized view","A relational table","b"));
    mcqMap.add(9302, mcq(9302,93,"technical","A skip list achieves O(log n) search by:","Balanced rotations","Adding multiple layers of linked lists with shortcuts","Hashing keys","Using a B-tree index","b"));
    mcqMap.add(9303, mcq(9303,93,"aptitude","A 10% discount followed by another 10% discount equals a total discount of?","20%","19%","18%","21%","b"));
    mcqMap.add(9304, mcq(9304,93,"hr","Describe your approach when you have to deliver bad news to a client.","Avoid the conversation","Be direct, empathetic, present facts, provide options or mitigation plan","Delegate the conversation to someone else","Send an email without follow-up","b"));
    mcqMap.add(9305, mcq(9305,93,"technical","The difference between process and thread: a thread","Has its own memory space","Is a separate operating system process","Shares memory with other threads in the same process","Cannot run concurrently","c"));
    codingMap.add(93001, code(93001,93,io,"Maximal Rectangle","Find the largest rectangle of 1s in a binary matrix.",null,opt("[[1,0,1,0,0],[1,0,1,1,1],[1,1,1,1,1],[1,0,0,1,0]]"),opt("6"),opt("Use largest rectangle in histogram per row.")));
    codingMap.add(93002, code(93002,93,io,"Interleaving String","Can s3 be formed by interleaving s1 and s2?",null,opt("s1=aabcc s2=dbbca s3=aadbbcbcac"),opt("false"),opt("2D DP.")));
    codingMap.add(93003, code(93003,93,ef,"Stack Overflow URL","Fix stack overflow.",opt("int sum(int n){ return n + sum(n-1); }"),null,null,opt("Missing base case: if(n==0) return 0;")));
    codingMap.add(93004, code(93004,93,op,"Autoboxing Cache","What is printed?",opt("Integer a=127; Integer b=127; System.out.println(a==b);\nInteger c=128; Integer d=128; System.out.println(c==d);"),null,opt("true\nfalse"),null));
    codingMap.add(93005, code(93005,93,io,"Count of Smaller Numbers After Self","For each element, count smaller to the right.",null,opt("[5,2,6,1]"),opt("[2,1,1,0]"),opt("Merge sort or BIT.")));

    // ── Level 94 ──────────────────────────────────────────────────────────────
    mcqMap.add(9401, mcq(9401,94,"technical","In a distributed system, 'idempotency keys' help prevent:","Data loss","Duplicate processing of retried requests","Unauthorized access","Cache invalidation","b"));
    mcqMap.add(9402, mcq(9402,94,"technical","Which network topology is most fault-tolerant?","Bus","Star","Ring","Mesh","d"));
    mcqMap.add(9403, mcq(9403,94,"aptitude","If log(2)=0.301, value of log(8)?","0.602","0.903","0.801","1.204","b"));
    mcqMap.add(9404, mcq(9404,94,"hr","You are asked to lead a team for the first time. How do you start?","Assert authority immediately","Listen to team members, understand their strengths and challenges, set clear goals together","Implement all changes on day one","Avoid making decisions for the first month","b"));
    mcqMap.add(9405, mcq(9405,94,"technical","Which HTTP caching header specifies how long a response can be cached?","ETag","Last-Modified","Cache-Control: max-age","Vary","c"));
    codingMap.add(94001, code(94001,94,io,"K Closest Points to Origin","Return k points closest to (0,0).",null,opt("points=[[1,3],[-2,2]] k=1"),opt("[[-2,2]]"),opt("Use max-heap of size k.")));
    codingMap.add(94002, code(94002,94,io,"Minimum Number of Refueling Stops","Find min stops to reach target.",null,opt("target=100 startFuel=10 stations=[[10,60],[20,30],[30,30],[60,40]]"),opt("2"),opt("Greedy with max-heap.")));
    codingMap.add(94003, code(94003,94,ef,"Wrong Synchronization","Find the issue.",opt("volatile int counter=0; void inc(){ counter++; }"),null,null,opt("volatile doesn't make ++ atomic; use AtomicInteger or synchronized.")));
    codingMap.add(94004, code(94004,94,op,"String Format","What is printed?",opt("System.out.printf(\"%.2f%n\", 3.14159);"),null,opt("3.14"),null));
    codingMap.add(94005, code(94005,94,io,"Find Minimum in Rotated Sorted Array","Find minimum in O(log n).",null,opt("[3,4,5,1,2]"),opt("1"),opt("Binary search; compare with rightmost.")));

    // ── Level 95 ──────────────────────────────────────────────────────────────
    mcqMap.add(9501, mcq(9501,95,"technical","Consistent hashing is preferred in distributed caches because:","It always hashes to the same node","Adding/removing nodes only remaps a small fraction of keys","It uses less memory","It provides strong consistency","b"));
    mcqMap.add(9502, mcq(9502,95,"technical","Which sorting algorithm is most efficient for sorting linked lists?","Quick Sort","Bubble Sort","Merge Sort","Counting Sort","c"));
    mcqMap.add(9503, mcq(9503,95,"aptitude","Two numbers are in ratio 3:5 and LCM is 75. Sum of numbers?","40","50","60","70","a"));
    mcqMap.add(9504, mcq(9504,95,"hr","How do you build trust with a new team?","Show results quickly and ignore relationship building","Be consistent, transparent, follow through on commitments, show genuine interest in others","Claim credit for everything","Never admit uncertainty","b"));
    mcqMap.add(9505, mcq(9505,95,"technical","The Decorator pattern differs from inheritance because it:","Is faster","Adds behavior dynamically at runtime","Requires less code","Is statically typed","b"));
    codingMap.add(95001, code(95001,95,io,"Ugly Number II","Find the n-th ugly number (factors only 2,3,5).",null,opt("n=10"),opt("12"),opt("DP with three pointers.")));
    codingMap.add(95002, code(95002,95,io,"Palindrome Pairs","Find all index pairs forming palindromes.",null,opt("[\"abcd\",\"dcba\",\"lls\",\"s\",\"sssll\"]"),opt("[[0,1],[1,0],[3,2],[2,4]]"),opt("Use a hash map.")));
    codingMap.add(95003, code(95003,95,ef,"Resource Leak","Find the resource issue.",opt("FileReader f = new FileReader(\"x.txt\"); // ... read ... // f never closed"),null,null,opt("Use try-with-resources.")));
    codingMap.add(95004, code(95004,95,op,"Static Inner Class","What is printed?",opt("class O{ static int x=5; static class I{ void show(){ System.out.println(x); } } } new O.I().show();"),null,opt("5"),null));
    codingMap.add(95005, code(95005,95,io,"Find Duplicate Number","Find the one duplicate in [1..n] array using O(1) space.",null,opt("[1,3,4,2,2]"),opt("2"),opt("Floyd's cycle detection.")));

    // ── Level 96 ──────────────────────────────────────────────────────────────
    mcqMap.add(9601, mcq(9601,96,"technical","In Kubernetes, a 'Pod' is:","A virtual machine","The smallest deployable unit, containing one or more containers","A service mesh","A configuration map","b"));
    mcqMap.add(9602, mcq(9602,96,"technical","Which index speeds up full-text search queries?","B-Tree Index","Hash Index","Full-Text Index","Bitmap Index","c"));
    mcqMap.add(9603, mcq(9603,96,"aptitude","Work done by A in 1/3 the time B takes. Ratio of work rates A:B?","3:1","1:3","2:1","1:2","a"));
    mcqMap.add(9604, mcq(9604,96,"hr","How do you handle receiving conflicting feedback from two senior colleagues?","Follow one and ignore the other","Acknowledge both, seek clarification, synthesize what aligns with goals, discuss with your manager","Get frustrated and do nothing","Always follow the more senior person","b"));
    mcqMap.add(9605, mcq(9605,96,"technical","Which HTTP method should be used to partially update a resource?","PUT","POST","PATCH","DELETE","c"));
    codingMap.add(96001, code(96001,96,io,"Coin Change II","Count ways to make amount using given coins.",null,opt("amount=5 coins=[1,2,5]"),opt("4"),opt("DP unbounded knapsack.")));
    codingMap.add(96002, code(96002,96,io,"Maximum Profit in Job Scheduling","Schedule non-overlapping jobs for maximum profit.",null,opt("startTime=[1,2,3,3] endTime=[3,4,5,6] profit=[50,10,40,70]"),opt("120"),opt("Sort by end time; DP + binary search.")));
    codingMap.add(96003, code(96003,96,ef,"Immutable List Modification","Find the runtime error.",opt("List<String> l = List.of(\"a\",\"b\"); l.add(\"c\");"),null,null,opt("List.of returns immutable list; use new ArrayList<>(List.of(...)).")));
    codingMap.add(96004, code(96004,96,op,"Ternary Type","What is printed?",opt("int x=5; System.out.println(x>3 ? 1 : 2.0);"),null,opt("1.0"),null));
    codingMap.add(96005, code(96005,96,io,"Longest Consecutive Sequence","Find length of longest consecutive sequence in O(n).",null,opt("[100,4,200,1,3,2]"),opt("4"),opt("Use a hash set.")));

    // ── Level 97 ──────────────────────────────────────────────────────────────
    mcqMap.add(9701, mcq(9701,97,"technical","The Saga pattern in microservices handles:","Service discovery","Distributed transactions via a sequence of local transactions","Load balancing","Schema migrations","b"));
    mcqMap.add(9702, mcq(9702,97,"technical","Which data structure is used in Huffman encoding?","Stack","Queue","Min-Heap","Trie","c"));
    mcqMap.add(9703, mcq(9703,97,"aptitude","A sequence: 3,6,11,18,27,38,? Next term?","50","51","52","53","b"));
    mcqMap.add(9704, mcq(9704,97,"hr","How do you manage stress during crunch time?","Work through all stress silently","Break work into smaller chunks, communicate openly, maintain focus on priorities, take short breaks","Avoid all deadlines","Blame the project plan","b"));
    mcqMap.add(9705, mcq(9705,97,"technical","Which problem is NP-complete?","Sorting","Shortest path","3-SAT (Boolean satisfiability)","Binary search","c"));
    codingMap.add(97001, code(97001,97,io,"Minimum Spanning Tree Variants","Find MST cost with Prim's algorithm.",null,opt("5 nodes; graph as adjacency matrix"),opt("MST cost"),opt("Use priority queue; pick minimum edge crossing cut.")));
    codingMap.add(97002, code(97002,97,io,"Zuma Game","Minimum moves to clear a row of balls.",null,opt("board=WRRBBW hand=RRB"),opt("2"),opt("Backtracking + memoization.")));
    codingMap.add(97003, code(97003,97,ef,"Scanner Not Closed","Identify the resource issue.",opt("Scanner sc = new Scanner(System.in); int n = sc.nextInt(); // no close"),null,null,opt("Use try-with-resources for Scanner.")));
    codingMap.add(97004, code(97004,97,op,"String Switch","What is printed?",opt("String s=\"two\"; switch(s){ case \"one\": System.out.println(1); break; case \"two\": System.out.println(2); case \"three\": System.out.println(3); }"),null,opt("2\n3"),null));
    codingMap.add(97005, code(97005,97,io,"Strange Printer","Minimum turns to print a string.",null,opt("\"aaabbb\""),opt("2"),opt("Interval DP.")));

    // ── Level 98 ──────────────────────────────────────────────────────────────
    mcqMap.add(9801, mcq(9801,98,"technical","Write-ahead logging (WAL) in databases ensures:","Faster reads","Durability by writing changes to a log before applying them","Better compression","Auto-scaling","b"));
    mcqMap.add(9802, mcq(9802,98,"technical","The Visitor pattern allows:","Object creation without specifying class","Adding operations to object structures without modifying them","Notifying multiple observers","Adapting incompatible interfaces","b"));
    mcqMap.add(9803, mcq(9803,98,"aptitude","If 2^10 = 1024, what is 2^20?","1,048,576","2,048,000","1,024,000","524,288","a"));
    mcqMap.add(9804, mcq(9804,98,"hr","How do you cultivate psychological safety in a team?","Discourage debate to avoid conflict","Encourage open discussion, welcome failure as learning, model vulnerability, reward candor","Only the manager speaks in meetings","Ignore interpersonal dynamics","b"));
    mcqMap.add(9805, mcq(9805,98,"technical","In concurrency, a 'race condition' occurs when:","Two processes compete for CPU","Correctness depends on the relative timing/ordering of threads","A thread is starved of resources","A lock is acquired multiple times","b"));
    codingMap.add(98001, code(98001,98,io,"Longest Valid Parentheses","Find the length of the longest valid parentheses substring.",null,opt("\")()())\""),opt("4"),opt("Stack or DP.")));
    codingMap.add(98002, code(98002,98,io,"Number of Distinct Islands","Count distinct island shapes in a grid.",null,opt("[[1,1,0,0,0],[1,1,0,0,0],[0,0,0,1,1],[0,0,0,1,1]]"),opt("1"),opt("DFS + record relative path signature.")));
    codingMap.add(98003, code(98003,98,ef,"Wrong Comparator","Fix the sort.",opt("Arrays.sort(arr, (a,b) -> a-b > 0 ? 1 : -1);"),null,null,opt("Edge case: use Integer.compare(a,b) to avoid overflow.")));
    codingMap.add(98004, code(98004,98,op,"Array Covariance","What happens at runtime?",opt("Object[] a = new String[3]; a[0] = 42;"),null,opt("ArrayStoreException"),null));
    codingMap.add(98005, code(98005,98,io,"Maximum Sum Rectangle","Find the max-sum sub-rectangle in a matrix.",null,opt("4x5 matrix"),opt("Maximum sum value"),opt("Fix two rows; apply Kadane's algorithm on column sums.")));

    // ── Level 99 ──────────────────────────────────────────────────────────────
    mcqMap.add(9901, mcq(9901,99,"technical","In database systems, MVCC (Multi-Version Concurrency Control) helps:","Increase storage","Allow concurrent reads without blocking writes","Speed up index scans","Compress data","b"));
    mcqMap.add(9902, mcq(9902,99,"technical","The 'Thundering herd' problem in caching occurs when:","Servers overheat","Many clients simultaneously query a cold cache or expired key","Writes overwhelm the cache","Read replicas fall behind","b"));
    mcqMap.add(9903, mcq(9903,99,"aptitude","A and B invest ₹5000 and ₹3000. Annual profit ₹800. B's share?","₹250","₹300","₹350","₹400","b"));
    mcqMap.add(9904, mcq(9904,99,"hr","Describe a time you influenced a decision without having authority.","Say you always have authority","STAR: presented data-backed recommendation, built consensus, achieved the outcome","Say you prefer others make decisions","Avoid the question","b"));
    mcqMap.add(9905, mcq(9905,99,"technical","The Halting Problem proves that:","All programs can be optimized","No algorithm can decide for all programs whether they halt","Sorting is NP-hard","Memory is always finite","b"));
    codingMap.add(99001, code(99001,99,io,"Minimum Cost to Cut a Stick","Find minimum cost to make all cuts on a stick.",null,opt("n=7 cuts=[1,3,4,5]"),opt("16"),opt("Interval DP; sort cuts first.")));
    codingMap.add(99002, code(99002,99,io,"Stone Game IV","Alice wins if last player to remove a perfect-square pile wins; determine winner.",null,opt("n=17"),opt("false"),opt("DP: dp[i] = can current player win?")));
    codingMap.add(99003, code(99003,99,ef,"Incorrect Generics","Fix the compile error.",opt("List list = new ArrayList(); list.add(\"hello\"); String s = list.get(0);"),null,null,opt("Use List<String> and parameterize ArrayList<>.")));
    codingMap.add(99004, code(99004,99,op,"Multi-catch","What is printed?",opt("try{ int[] a=new int[2]; a[5]=10; }catch(ArrayIndexOutOfBoundsException|NullPointerException e){ System.out.println(e.getClass().getSimpleName()); }"),null,opt("ArrayIndexOutOfBoundsException"),null));
    codingMap.add(99005, code(99005,99,io,"Parallel Courses III","Find minimum time to finish all courses with dependencies and durations.",null,opt("n=3 relations=[[1,3],[2,3]] time=[3,2,5]"),opt("8"),opt("Topological sort + DP.")));

    // ── Level 100 ─────────────────────────────────────────────────────────────
    mcqMap.add(10001, mcq(10001,100,"technical","Google Spanner achieves external consistency using:","Lamport clocks","TrueTime API with confidence intervals","Vector clocks","Paxos alone","b"));
    mcqMap.add(10002, mcq(10002,100,"technical","Which technique reduces the cold-start problem in serverless computing?","Bigger instances","Provisioned concurrency / warm instances","Longer timeouts","More replicas","b"));
    mcqMap.add(10003, mcq(10003,100,"aptitude","Find x: log₂(x) + log₂(x-2) = 3","4","6","8","2","a"));
    mcqMap.add(10004, mcq(10004,100,"hr","You have built and delivered an impactful product. How do you scale that success?","Keep it to yourself","Document learnings, mentor others, identify repeatable patterns, advocate for resources to expand","Wait for management to scale it","Only share with close colleagues","b"));
    mcqMap.add(10005, mcq(10005,100,"technical","The 'Little's Law' states: L = λW, where L is average items in system, λ is throughput, and W is:","Total items processed","Average time an item spends in the system","System capacity","Queue depth","b"));
    codingMap.add(100001, code(100001,100,io,"Basic Calculator III","Evaluate expression with +,-,*,/,(,).",null,opt("\"2*(5+5*2)/3+(6/2+8)\""),opt("21"),opt("Recursive descent parser.")));
    codingMap.add(100002, code(100002,100,io,"Number of Ways to Reorder Array to Get Same BST","Count orderings that produce the same BST.",null,opt("[3,1,2,4]"),opt("3"),opt("Combinatorics + DFS on BST structure.")));
    codingMap.add(100003, code(100003,100,ef,"Memory Model Visibility","Fix the visibility issue.",opt("class Task{ boolean stop=false; void run(){ while(!stop){} } void halt(){ stop=true; } }"),null,null,opt("Declare stop as volatile to ensure cross-thread visibility.")));
    codingMap.add(100004, code(100004,100,op,"ForkJoin","What is the expected output of a parallel sum of [1..4]?",opt("ForkJoinPool pool; RecursiveTask summing [1,2,3,4]"),null,opt("10"),null));
    codingMap.add(100005, code(100005,100,io,"Design Search Autocomplete System","Return top-3 suggestions matching prefix as user types.",null,opt("Input: sentences=[\"i love you\",\"island\",\"ironman\"] times=[5,3,2]; type 'i'"),opt("[\"i love you\",\"island\",\"ironman\"]"),opt("Trie + frequency map.")));
  };
};
