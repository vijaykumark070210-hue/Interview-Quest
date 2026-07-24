import Map "mo:core/Map";
import T "../types/game";

module {

  public func seedQ26to50(
    mcqMap : Map.Map<Nat, T.McqQuestion>,
    codingMap : Map.Map<Nat, T.CodingChallenge>
  ) {

    // ── helpers ────────────────────────────────────────────────────────────────
    func mcq(id:Nat, lvl:Nat, cat:Text, q:Text,
             a:Text,b:Text,c:Text,d:Text, ans:Text) : T.McqQuestion = {
      id; levelId=lvl; category=cat; question=q;
      options=[{id="a";text=a},{id="b";text=b},{id="c";text=c},{id="d";text=d}];
      correctOptionId=ans; points=10
    };
    func io(id:Nat, lvl:Nat, title:Text, desc:Text,
            si:?Text, so:?Text, hint:?Text) : T.CodingChallenge = {
      id; levelId=lvl; challengeType=#inputOutput;
      title; description=desc; codeSnippet=null;
      sampleInput=si; sampleOutput=so; hint; points=10
    };
    func ef(id:Nat, lvl:Nat, title:Text, desc:Text,
            code:Text, so:Text, hint:?Text) : T.CodingChallenge = {
      id; levelId=lvl; challengeType=#errorFinding;
      title; description=desc; codeSnippet=?code;
      sampleInput=null; sampleOutput=?so; hint; points=10
    };
    func op(id:Nat, lvl:Nat, title:Text, desc:Text,
            code:Text, so:Text, hint:?Text) : T.CodingChallenge = {
      id; levelId=lvl; challengeType=#outputPrediction;
      title; description=desc; codeSnippet=?code;
      sampleInput=null; sampleOutput=?so; hint; points=10
    };

    func addM(q:T.McqQuestion) { mcqMap.add(q.id, q) };
    func addC(c:T.CodingChallenge) { codingMap.add(c.id, c) };

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 26
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(2601,26,"aptitude","A bag has 4 red and 6 blue balls. What is the probability of picking a red ball?",
      "2/5","3/5","1/4","1/2","a"));
    addM(mcq(2602,26,"aptitude","Find the next number: 3, 6, 12, 24, __",
      "36","48","42","40","b"));
    addM(mcq(2603,26,"technical","Which sorting algorithm has best-case O(n) time complexity?",
      "Quick Sort","Merge Sort","Insertion Sort","Heap Sort","c"));
    addM(mcq(2604,26,"technical","What does OOP stand for?",
      "Object Oriented Programming","Open Object Processing","Ordered Object Protocol","Object Optimized Program","a"));
    addM(mcq(2605,26,"hr","Your manager gives you conflicting instructions from two senior leaders. What do you do?",
      "Follow whichever is senior","Ignore both until resolved","Ask your manager to clarify priority","Do both tasks simultaneously","c"));

    addC(io(26001,26,"Sum of Digits","Write a function that returns the sum of digits of a positive integer.",
      ?"253",?"10",?"Sum each digit")); // 2+5+3=10
    addC(ef(26002,26,"Fix the Loop","Find and fix the bug in this Python loop.",
      "for i in range(1, 5):\n    print(i)\nprint(i + 1)","1\n2\n3\n4\n6",?"Loop ends at i=4"));
    addC(op(26003,26,"List Slicing","What does this Python code print?",
      "x = [10,20,30,40,50]\nprint(x[1:4])","[20, 30, 40]",?"Slicing is [start:end) exclusive"));
    addC(io(26004,26,"Reverse Words","Given a sentence, reverse the order of words.",
      ?"hello world foo",?"foo world hello",?"Split and reverse"));
    addC(op(26005,26,"Integer Division","What is printed?",
      "print(17 // 3)\nprint(17 % 3)","5\n2",?"Floor division and modulo"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 27
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(2701,27,"aptitude","Two dice are rolled. What is the probability of getting a sum of 7?",
      "1/6","5/36","7/36","1/4","a"));
    addM(mcq(2702,27,"aptitude","Find the missing term: 1, 4, 9, 16, __, 36",
      "20","25","24","30","b"));
    addM(mcq(2703,27,"technical","In recursion, what is the base case?",
      "The recursive call","The condition that stops recursion","The first function call","The return type","b"));
    addM(mcq(2704,27,"technical","Which data structure uses LIFO?",
      "Queue","Stack","Linked List","Tree","b"));
    addM(mcq(2705,27,"hr","A teammate consistently misses deadlines. How do you handle this?",
      "Complain to manager immediately","Talk privately to understand issues","Do their work silently","Ignore the problem","b"));

    addC(io(27001,27,"Factorial Recursive","Implement factorial using recursion.",
      ?"5",?"120",?"Base case: fact(0)=1"));
    addC(ef(27002,27,"Fix Recursion","Fix the bug in this recursive function.",
      "def count_down(n):\n    print(n)\n    count_down(n - 1)","Missing base case; should stop at 0",?"Add if n == 0: return"));
    addC(op(27003,27,"Stack Behavior","What is the output?",
      "stack = []\nstack.append(1)\nstack.append(2)\nstack.append(3)\nprint(stack.pop())\nprint(stack.pop())","3\n2",?"Last in, first out"));
    addC(io(27004,27,"Power Function","Compute x raised to power n using recursion.",
      ?"2 10",?"1024",?"power(x,n) = x * power(x,n-1)"));
    addC(op(27005,27,"String Multiplication","What does this print?",
      "print('ab' * 3)","ababab",?"String repetition"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 28
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(2801,28,"aptitude","A card is drawn from a standard 52-card deck. Probability it is a king?",
      "1/13","1/26","4/52","Both a and c","d"));
    addM(mcq(2802,28,"aptitude","Find next: 2, 5, 10, 17, 26, __",
      "35","37","36","38","b"));
    addM(mcq(2803,28,"technical","What is the time complexity of binary search?",
      "O(n)","O(n log n)","O(log n)","O(1)","c"));
    addM(mcq(2804,28,"technical","Which OOP principle hides implementation details?",
      "Inheritance","Polymorphism","Encapsulation","Abstraction","c"));
    addM(mcq(2805,28,"hr","You discover a critical bug the night before a product launch. What do you do?",
      "Ship and fix later","Stay quiet, hope it's not noticed","Inform the team lead immediately and propose a fix","Rollback all changes","c"));

    addC(io(28001,28,"Fibonacci Nth","Return the Nth Fibonacci number (1-indexed).",
      ?"8",?"21",?"F(8)=21"));
    addC(ef(28002,28,"Binary Search Bug","Find the bug in this binary search.",
      "def bsearch(arr, t):\n    lo, hi = 0, len(arr)\n    while lo < hi:\n        mid = (lo+hi)//2\n        if arr[mid]==t: return mid\n        elif arr[mid]<t: lo=mid\n        else: hi=mid\n    return -1","hi should be len(arr)-1 and lo=mid+1",?"Off-by-one in lo update causes infinite loop"));
    addC(op(28003,28,"Boolean Logic","What is printed?",
      "x = True\ny = False\nprint(x and not y)\nprint(not x or y)","True\nFalse",?"Evaluate boolean expressions"));
    addC(io(28004,28,"Count Vowels","Count the number of vowels in a string.",
      ?"education",?"5",?"a,e,i,o,u count"));
    addC(op(28005,28,"Nested List","What is the output?",
      "m = [[1,2],[3,4],[5,6]]\nprint(m[1][1])","4",?"Row 1, column 1"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 29
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(2901,29,"aptitude","What is the probability of getting heads twice in two fair coin tosses?",
      "1/2","1/4","3/4","1/3","b"));
    addM(mcq(2902,29,"aptitude","Find next: 100, 50, 25, 12.5, __",
      "6","6.25","5","7","b"));
    addM(mcq(2903,29,"technical","Bubble sort compares adjacent elements. Its average time complexity is:",
      "O(n)","O(n log n)","O(n^2)","O(log n)","c"));
    addM(mcq(2904,29,"technical","Which keyword is used to inherit a class in Java?",
      "implements","inherits","extends","super","c"));
    addM(mcq(2905,29,"hr","You are given a tight deadline. How do you prioritize tasks?",
      "Work on easiest tasks first","Work 24 hours non-stop","List tasks by impact and tackle highest-value first","Ask for deadline extension immediately","c"));

    addC(io(29001,29,"Check Palindrome","Check if a string is a palindrome.",
      ?"racecar",?"true",?"Compare with its reverse"));
    addC(ef(29002,29,"Class Inheritance Bug","Fix the error in this Python class.",
      "class Animal:\n    def speak(self):\n        return 'sound'\nclass Dog(Animal):\n    def speak(self):\n        return super.speak() + ' woof'","super() must be called as super().speak()",?"super() needs parentheses"));
    addC(op(29003,29,"Range Function","What does this print?",
      "for i in range(2, 10, 3):\n    print(i, end=' ')","2 5 8 ",?"range(start, stop, step)"));
    addC(io(29004,29,"GCD","Compute the greatest common divisor of two numbers.",
      ?"48 18",?"6",?"Use Euclid's algorithm"));
    addC(op(29005,29,"Dictionary Access","What is printed?",
      "d = {'a':1,'b':2,'c':3}\nprint(d.get('b',0))\nprint(d.get('z',99))","2\n99",?".get(key, default)"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 30
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(3001,30,"aptitude","A number is chosen from 1–20. What is the probability it is divisible by 4?",
      "1/4","1/5","3/20","1/3","a"));
    addM(mcq(3002,30,"aptitude","Find next: 1, 1, 2, 3, 5, 8, __",
      "11","12","13","14","c"));
    addM(mcq(3003,30,"technical","Which sorting algorithm uses divide-and-conquer?",
      "Bubble Sort","Selection Sort","Merge Sort","Insertion Sort","c"));
    addM(mcq(3004,30,"technical","An abstract class in OOP:",
      "Cannot have any methods","Can be instantiated","Cannot be instantiated","Must override all methods","c"));
    addM(mcq(3005,30,"hr","How do you handle a situation where you strongly disagree with your team's decision?",
      "Implement the decision but document your concerns","Refuse to participate","Complain to senior management","Leave the team","a"));

    addC(io(30001,30,"FizzBuzz","Print numbers 1-N; multiple of 3: Fizz, multiple of 5: Buzz, both: FizzBuzz.",
      ?"15",?"1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",?"Check 15 first"));
    addC(ef(30002,30,"Merge Sort Bug","Find the error in this merge function.",
      "def merge(a,b):\n    res=[]\n    i=j=0\n    while i<len(a) and j<len(b):\n        if a[i]<b[j]: res.append(a[i]); i+=1\n        else: res.append(b[j]); j+=1\n    return res","Missing: extend with remaining elements of a or b",?"After while loop, add res+a[i:]+b[j:]"));
    addC(op(30003,30,"List Comprehension","What is printed?",
      "result = [x**2 for x in range(1,6)]\nprint(result)","[1, 4, 9, 16, 25]",?"Square each from 1 to 5"));
    addC(io(30004,30,"Prime Check","Determine if a number is prime.",
      ?"29",?"true",?"Check divisibility up to sqrt(n)"));
    addC(op(30005,30,"Ternary Expression","What is the output?",
      "x = 10\nresult = 'even' if x % 2 == 0 else 'odd'\nprint(result)","even",?"Ternary: value if condition else other"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 31
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(3101,31,"aptitude","If P(A)=0.3 and P(B)=0.4 and they are independent, find P(A and B).",
      "0.7","0.12","0.1","0.34","b"));
    addM(mcq(3102,31,"aptitude","Find next: 7, 14, 28, 56, __",
      "100","112","108","98","b"));
    addM(mcq(3103,31,"technical","Which traversal visits root, then left, then right in a binary tree?",
      "Inorder","Postorder","Preorder","Level-order","c"));
    addM(mcq(3104,31,"technical","Polymorphism in OOP means:",
      "Multiple classes in one file","One interface, many implementations","Same class called many times","Multiple constructors","b"));
    addM(mcq(3105,31,"hr","How do you approach learning a new technology required for a project with a tight timeline?",
      "Refuse the project","Learn only the minimum required to complete the task","Study everything before starting","Delegate to someone who knows it","b"));

    addC(io(31001,31,"Linked List Length","Given a singly linked list, return its length.",
      ?"1 -> 2 -> 3 -> 4 -> null",?"4",?"Traverse until null"));
    addC(ef(31002,31,"Null Pointer","Fix this linked list traversal.",
      "node = head\nwhile node != None:\n    print(node.val)\n    node = node.next.next","Should advance by one node: node = node.next",?"Skipping nodes causes crashes"));
    addC(op(31003,31,"Set Operations","What is printed?",
      "a = {1,2,3,4}\nb = {3,4,5,6}\nprint(a & b)\nprint(a | b)","{3, 4}\n{1, 2, 3, 4, 5, 6}",?"& is intersection, | is union"));
    addC(io(31004,31,"Preorder Traversal","Print preorder traversal of a binary tree represented as array.",
      ?"[1,2,3,4,5]",?"1 2 4 5 3",?"Root, left subtree, right subtree"));
    addC(op(31005,31,"Lambda","What is the output?",
      "f = lambda x, y: x * y + 1\nprint(f(3, 4))","13",?"3*4+1=13"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 32
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(3201,32,"aptitude","A jar has 3 green and 7 red marbles. Two are drawn without replacement. P(both red)?",
      "7/15","42/90","21/45","All of the above","d"));
    addM(mcq(3202,32,"aptitude","Find next: 3, 9, 27, 81, __",
      "162","243","240","200","b"));
    addM(mcq(3203,32,"technical","What is a hash collision?",
      "Two keys map to the same hash bucket","Hash table overflow","A hashing error","Deleting a hash entry","a"));
    addM(mcq(3204,32,"technical","Which access modifier makes a member accessible only within its class?",
      "public","protected","private","default","c"));
    addM(mcq(3205,32,"hr","Your project is behind schedule. How do you communicate this to stakeholders?",
      "Hide it until you catch up","Report it proactively with a revised plan","Blame team members","Ask for the deadline to be cancelled","b"));

    addC(io(32001,32,"Bubble Sort","Sort an array of integers using bubble sort.",
      ?"5 3 8 1 2",?"1 2 3 5 8",?"Compare adjacent pairs, swap if needed"));
    addC(ef(32002,32,"Off-by-One Bubble","Fix the bubble sort loop bounds.",
      "def bubble(a):\n    n=len(a)\n    for i in range(n):\n        for j in range(n):\n            if a[j]>a[j+1]:\n                a[j],a[j+1]=a[j+1],a[j]\n    return a","Inner loop should be range(n-i-1) to avoid index out of range",?"Outer loop reduces needed comparisons"));
    addC(op(32003,32,"Dictionary Comprehension","What is printed?",
      "d = {k: k**2 for k in range(1,5)}\nprint(d)","{1: 1, 2: 4, 3: 9, 4: 16}",?"Dict comprehension key:value"));
    addC(io(32004,32,"Count Character","Count occurrences of a given character in a string.",
      ?"banana a",?"3",?"Iterate and compare"));
    addC(op(32005,32,"Chained Comparison","What is the result?",
      "x = 5\nprint(1 < x < 10)\nprint(x == 5 == 5)","True\nTrue",?"Python allows chained comparisons"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 33
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(3301,33,"aptitude","In how many ways can 4 people sit in a row?",
      "16","24","12","8","b"));
    addM(mcq(3302,33,"aptitude","Find next: 256, 64, 16, 4, __",
      "2","1","0.5","0.25","b"));
    addM(mcq(3303,33,"technical","What is the space complexity of merge sort?",
      "O(1)","O(log n)","O(n)","O(n^2)","c"));
    addM(mcq(3304,33,"technical","In OOP, a constructor is used to:",
      "Destroy an object","Initialize an object when created","Define class methods","Inherit from parent","b"));
    addM(mcq(3305,33,"hr","You are assigned to work with a colleague you find difficult to work with. What is your approach?",
      "Refuse the assignment","Maintain professional behavior and focus on work goals","Complain to HR","Ask management to replace them","b"));

    addC(io(33001,33,"Selection Sort","Sort an array using selection sort.",
      ?"64 25 12 22 11",?"11 12 22 25 64",?"Find minimum in remaining array"));
    addC(ef(33002,33,"Selection Sort Bug","Find the bug.",
      "def sel_sort(a):\n    for i in range(len(a)):\n        min_i = i\n        for j in range(i, len(a)):\n            if a[j] < a[min_i]:\n                min_i = j\n        a[i], a[min_i] = a[min_i], a[i]\n    return a","Inner loop should start at i+1 not i",?"Starting at i compares element with itself"));
    addC(op(33003,33,"Enumerate","What is the output?",
      "for i, v in enumerate(['a','b','c']):\n    print(i, v)","0 a\n1 b\n2 c",?"enumerate returns (index, value)"));
    addC(io(33004,33,"Anagram Check","Check if two strings are anagrams.",
      ?"listen silent",?"true",?"Sort both strings and compare"));
    addC(op(33005,33,"Global Variable","What is printed?",
      "x = 10\ndef f():\n    x = 20\n    print(x)\nf()\nprint(x)","20\n10",?"Local x shadows global x"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 34
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(3401,34,"aptitude","How many 3-digit numbers can be formed from digits 1-5 without repetition?",
      "60","125","120","100","a")); // P(5,3)=60
    addM(mcq(3402,34,"aptitude","Series: 1, 3, 7, 15, 31, __",
      "53","63","55","67","b"));
    addM(mcq(3403,34,"technical","Which data structure is best for implementing a priority queue?",
      "Array","Linked List","Heap","Hash Table","c"));
    addM(mcq(3404,34,"technical","Method overloading means:",
      "Same method name, different parameters","Different class, same method","Overriding parent method","Two objects sharing a method","a"));
    addM(mcq(3405,34,"hr","Your manager asks you to do something you believe is unethical. What do you do?",
      "Do it without question","Refuse and resign","Raise concern professionally and escalate if needed","Do it and complain to colleagues","c"));

    addC(io(34001,34,"Insertion Sort","Sort an array using insertion sort.",
      ?"12 11 13 5 6",?"5 6 11 12 13",?"Shift elements right to insert"));
    addC(ef(34002,34,"Heap Push Bug","Fix the heap push.",
      "import heapq\nh = []\nheapq.heappush(h, 5, 1, 3)\nprint(heapq.heappop(h))","heappush takes only two args: heap and item",?"Push each element separately"));
    addC(op(34003,34,"Zip Function","What is the output?",
      "a = [1,2,3]\nb = ['x','y','z']\nfor p,q in zip(a,b):\n    print(p,q)","1 x\n2 y\n3 z",?"zip pairs elements"));
    addC(io(34004,34,"Second Largest","Find the second largest number in a list.",
      ?"3 1 4 1 5 9 2 6",?"6",?"Sort or track top-2"));
    addC(op(34005,34,"Walrus Operator","What is printed?",
      "data = [1,2,3,4,5]\nif n := len(data):\n    print('Length:', n)","Length: 5",?":= assigns and returns value"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 35
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(3501,35,"aptitude","P(A)=0.6, P(B|A)=0.5. Find P(A and B).",
      "0.3","0.1","0.5","0.6","a"));
    addM(mcq(3502,35,"aptitude","Find next: 2, 6, 12, 20, 30, __",
      "40","42","44","46","b"));
    addM(mcq(3503,35,"technical","In a min-heap, the root contains:",
      "Maximum value","Minimum value","Median value","Random value","b"));
    addM(mcq(3504,35,"technical","Which design pattern creates objects without specifying exact class?",
      "Singleton","Factory","Observer","Decorator","b"));
    addM(mcq(3505,35,"hr","You receive critical feedback on your work. How do you respond?",
      "Defend your work aggressively","Ignore the feedback","Thank them, reflect, and improve","Complain to peers","c"));

    addC(io(35001,35,"Binary Search","Implement binary search on a sorted array.",
      ?"1 3 5 7 9 11\n7",?"3",?"Return index 3 (0-based)"));
    addC(ef(35002,35,"Factory Bug","Fix the factory method.",
      "class Shape:\n    pass\nclass Circle(Shape):\n    pass\ndef create(type):\n    if type='circle': return Circle()\n    return Shape()","= should be == in comparison",?"Assignment vs equality check"));
    addC(op(35003,35,"args kwargs","What is printed?",
      "def f(*args, **kwargs):\n    print(len(args), len(kwargs))\nf(1,2,3, x=4, y=5)","3 2",?"3 positional, 2 keyword args"));
    addC(io(35004,35,"Matrix Transpose","Transpose a 2x3 matrix.",
      ?"1 2 3\n4 5 6",?"1 4\n2 5\n3 6",?"Swap rows and columns"));
    addC(op(35005,35,"is vs ==","What is printed?",
      "a = [1,2,3]\nb = [1,2,3]\nprint(a == b)\nprint(a is b)","True\nFalse",?"== checks value, is checks identity"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 36
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(3601,36,"aptitude","Choose the odd one out in series: 2, 3, 5, 7, 9, 11",
      "9","7","5","11","a")); // 9 is not prime
    addM(mcq(3602,36,"aptitude","If a train travels 90 km in 1.5 hours, what is its speed in km/h?",
      "45","60","75","90","b"));
    addM(mcq(3603,36,"technical","Which notation represents time complexity that is an upper bound?",
      "Omega","Theta","Big-O","Little-o","c"));
    addM(mcq(3604,36,"technical","An interface in Java can contain:",
      "Only abstract methods (Java 7)","Abstract and default methods (Java 8+)","Constructors","All of the above","b"));
    addM(mcq(3605,36,"hr","You make a mistake that impacts the project. What is the best immediate action?",
      "Blame external factors","Acknowledge it, fix it, and learn from it","Keep quiet","Wait for someone to notice","b"));

    addC(io(36001,36,"Sieve of Eratosthenes","Print all primes up to N.",
      ?"30",?"2 3 5 7 11 13 17 19 23 29",?"Mark composites iteratively"));
    addC(ef(36002,36,"Sieve Bug","Fix the sieve.",
      "def sieve(n):\n    primes=[True]*(n+1)\n    primes[0]=primes[1]=False\n    for i in range(2,n):\n        if primes[i]:\n            for j in range(i*i,n,i):\n                primes[j]=False\n    return [i for i in range(n) if primes[i]]","range(i*i,n,i) should be range(i*i,n+1,i) and return range up to n+1",?"Inclusive upper bound needed"));
    addC(op(36003,36,"Unpacking","What is the output?",
      "first, *rest = [1,2,3,4,5]\nprint(first)\nprint(rest)","1\n[2, 3, 4, 5]",?"* captures remaining elements"));
    addC(io(36004,36,"Rotate Array","Rotate an array left by k positions.",
      ?"1 2 3 4 5\n2",?"3 4 5 1 2",?"Slice and concatenate"));
    addC(op(36005,36,"String Format","What is printed?",
      "name='Alice'\nage=30\nprint(f'{name} is {age} years old.')","Alice is 30 years old.",?"f-string interpolation"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 37
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(3701,37,"aptitude","There are 5 red and 3 blue pens. Probability of drawing 2 red pens?",
      "5/14","10/28","20/56","All of the above","d"));
    addM(mcq(3702,37,"aptitude","Find next: 11, 13, 17, 19, 23, __",
      "25","27","29","31","c")); // next prime
    addM(mcq(3703,37,"technical","Dijkstra's algorithm finds:",
      "Minimum spanning tree","Shortest path in weighted graph","Longest path","Topological sort","b"));
    addM(mcq(3704,37,"technical","In Python, a generator uses which keyword?",
      "return","yield","produce","generate","b"));
    addM(mcq(3705,37,"hr","A new team member is struggling. How do you help without hurting their confidence?",
      "Point out all their mistakes publicly","Offer private, specific, constructive help","Ignore them","Take over their tasks","b"));

    addC(io(37001,37,"Binary to Decimal","Convert a binary string to decimal.",
      ?"1101",?"13",?"Each bit: 8+4+0+1=13"));
    addC(ef(37002,37,"Generator Bug","Fix this generator.",
      "def countdown(n):\n    while n > 0:\n        return n\n        n -= 1\nfor v in countdown(3): print(v)","return should be yield; n-=1 must be before yield or after yield",?"Use yield to pause execution"));
    addC(op(37003,37,"Iterator","What is printed?",
      "gen = (x*2 for x in range(1,4))\nprint(next(gen))\nprint(next(gen))","2\n4",?"Generator expression, next() pulls one value"));
    addC(io(37004,37,"Decimal to Binary","Convert a decimal integer to binary string without using bin().",
      ?"13",?"1101",?"Divide by 2 and collect remainders"));
    addC(op(37005,37,"Nested Function","What is the output?",
      "def outer(x):\n    def inner(y):\n        return x + y\n    return inner\nadd5 = outer(5)\nprint(add5(3))","8",?"Closure: inner captures x=5"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 38
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(3801,38,"aptitude","A coin is tossed 3 times. Probability of at least 2 heads?",
      "1/2","3/8","5/8","1/4","a")); // P(2H)+P(3H)=3/8+1/8=4/8=1/2
    addM(mcq(3802,38,"aptitude","Find missing: 5, 10, __, 40, 80",
      "15","20","25","30","b"));
    addM(mcq(3803,38,"technical","What is a deadlock in operating systems?",
      "CPU overload","Two processes waiting for each other's resources indefinitely","A process running forever","Memory overflow","b"));
    addM(mcq(3804,38,"technical","Which Python data structure maintains insertion order (Python 3.7+)?",
      "Set","Dictionary","Tuple","All of the above","b"));
    addM(mcq(3805,38,"hr","How do you handle negative feedback from a client?",
      "Ignore it","Respond defensively","Listen actively, apologize if needed, and propose a solution","Blame your team","c"));

    addC(io(38001,38,"LCM","Find the Least Common Multiple of two numbers.",
      ?"12 18",?"36",?"LCM = a*b / GCD(a,b)"));
    addC(ef(38002,38,"Deadlock Fix","Identify the issue with locking order.",
      "# Thread 1: locks A then B\n# Thread 2: locks B then A\n# This can cause deadlock\n# Fix: always lock in same order A then B","Both threads must acquire locks in same order to prevent deadlock",?"Consistent lock ordering prevents deadlock"));
    addC(op(38003,38,"Sorted with Key","What is the output?",
      "words = ['banana','apple','cherry']\nresult = sorted(words, key=len)\nprint(result)","['apple', 'banana', 'cherry']",?"Sort by length: 5,6,6 — stable sort preserves banana/cherry order"));
    addC(io(38004,38,"Spiral Matrix","Print elements of an NxN matrix in spiral order.",
      ?"1 2 3\n4 5 6\n7 8 9",?"1 2 3 6 9 8 7 4 5",?"Peel outer ring then recurse"));
    addC(op(38005,38,"Try Except Else","What is printed?",
      "try:\n    x = int('42')\nexcept ValueError:\n    print('error')\nelse:\n    print('ok', x)","ok 42",?"else runs if no exception"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 39
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(3901,39,"aptitude","Expected value of rolling a fair 6-sided die?",
      "3","3.5","4","2.5","b"));
    addM(mcq(3902,39,"aptitude","Find next: 1, 2, 4, 7, 11, 16, __",
      "20","22","23","25","b")); // diff: 1,2,3,4,5,6 → +6=22
    addM(mcq(3903,39,"technical","In graph theory, a tree with N nodes has how many edges?",
      "N","N-1","N+1","2N","b"));
    addM(mcq(3904,39,"technical","What does DRY stand for in software engineering?",
      "Do Repeat Yourself","Don't Repeat Yourself","Data Relative to You","Dynamic Resource Yield","b"));
    addM(mcq(3905,39,"hr","You're overwhelmed with tasks. What do you do?",
      "Work extra hours silently","Tell your manager and discuss reprioritization","Quit","Ignore low-priority tasks without informing anyone","b"));

    addC(io(39001,39,"Queue Using Stacks","Implement a queue using two stacks. Enqueue 3 items then dequeue 2.",
      ?"enqueue 1 2 3 dequeue 2",?"1\n2",?"Transfer stack1 to stack2 on dequeue"));
    addC(ef(39002,39,"BFS Bug","Fix this BFS.",
      "from collections import deque\ndef bfs(graph, start):\n    visited = set()\n    queue = deque([start])\n    while queue:\n        node = queue.popleft()\n        print(node)\n        for n in graph[node]:\n            queue.append(n)\n    return visited","visited.add(node) is missing before or after print",?"Nodes must be marked visited to avoid cycles"));
    addC(op(39003,39,"String Join","What is printed?",
      "parts = ['Hello', 'World', '2025']\nresult = '-'.join(parts)\nprint(result)","Hello-World-2025",?"join concatenates with separator"));
    addC(io(39004,39,"Detect Cycle","Detect if a linked list has a cycle.",
      ?"1->2->3->4->2 (cycle)",?"true",?"Floyd's two-pointer algorithm"));
    addC(op(39005,39,"Class Method","What is printed?",
      "class Counter:\n    count = 0\n    @classmethod\n    def increment(cls): cls.count += 1\nCounter.increment()\nCounter.increment()\nprint(Counter.count)","2",?"classmethod operates on class variable"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 40
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(4001,40,"aptitude","5 friends share a prize. In how many ways can rank 1st and 2nd be assigned?",
      "10","20","25","15","b")); // P(5,2)=20
    addM(mcq(4002,40,"aptitude","Find next: 0, 1, 3, 6, 10, 15, __",
      "20","21","22","19","b")); // triangular numbers
    addM(mcq(4003,40,"technical","Which algorithm is used in network routing to find shortest path?",
      "BFS","DFS","Dijkstra","Prim","c"));
    addM(mcq(4004,40,"technical","What is memoization?",
      "Storing function results to avoid recomputation","Freeing memory","Compressing data","Sorting cached data","a"));
    addM(mcq(4005,40,"hr","A client changes requirements mid-project. How do you respond?",
      "Refuse all changes","Accept all changes without review","Assess impact, communicate tradeoffs, agree on adjusted scope","Deliver original scope and ignore changes","c"));

    addC(io(40001,40,"Memoized Fibonacci","Compute Fibonacci using memoization.",
      ?"10",?"55",?"Cache previously computed values"));
    addC(ef(40002,40,"Memoization Bug","Fix the memoized function.",
      "cache = {}\ndef fib(n):\n    if n <= 1: return n\n    if n in cache: return cache[n]\n    result = fib(n-1) + fib(n-2)\n    return result","Missing: cache[n] = result before return",?"Must store result in cache"));
    addC(op(40003,40,"Default Mutable Arg","What is printed?",
      "def f(x, lst=[]):\n    lst.append(x)\n    return lst\nprint(f(1))\nprint(f(2))","[1]\n[1, 2]",?"Default mutable arg is shared across calls"));
    addC(io(40004,40,"Knapsack 0/1","Solve 0/1 knapsack: capacity 5, items [(2,3),(3,4),(4,5)].",
      ?"capacity=5",?"7",?"Select items (2,3) and (3,4) for total weight 5, value 7"));
    addC(op(40005,40,"Staticmethod","What is printed?",
      "class Math:\n    @staticmethod\n    def add(a,b): return a+b\nprint(Math.add(3,4))","7",?"staticmethod called on class, no self"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 41
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(4101,41,"aptitude","Permutations of letters in 'LEVEL': how many distinct arrangements?",
      "120","60","30","40","b")); // 5!/2! = 60
    addM(mcq(4102,41,"aptitude","Find next: 2, 8, 18, 32, 50, __",
      "68","72","64","70","b")); // 2n^2: n=6 → 72
    addM(mcq(4103,41,"technical","A stack overflow error in recursion typically means:",
      "Too much memory","No base case or base case never reached","Stack has too many elements","All of the above","b"));
    addM(mcq(4104,41,"technical","Which keyword in Python is used to handle exceptions?",
      "catch","error","except","handle","c"));
    addM(mcq(4105,41,"hr","How do you ensure quality when working under time pressure?",
      "Skip testing","Focus only on core functionality and test critical paths","Deliver everything and fix bugs later","Reduce scope without informing stakeholders","b"));

    addC(io(41001,41,"String Compression","Compress a string by counting consecutive characters.",
      ?"aabcccdddd",?"a2b1c3d4",?"Count consecutive chars"));
    addC(ef(41002,41,"Exception Handling Bug","Fix this exception handler.",
      "try:\n    result = 10 / 0\nexcept:\n    print('division error')\nfinally\n    print('done')","Missing colon after finally",?"finally: needs colon"));
    addC(op(41003,41,"Complex Comprehension","What is printed?",
      "matrix = [[i*j for j in range(1,4)] for i in range(1,4)]\nprint(matrix[1][2])","6",?"Row 1 (i=2), col 2 (j=3): 2*3=6"));
    addC(io(41004,41,"Count Words","Count word frequency in a sentence.",
      ?"to be or not to be",?"to:2 be:2 or:1 not:1",?"Use a frequency map"));
    addC(op(41005,41,"Property Decorator","What is printed?",
      "class Circle:\n    def __init__(self, r): self._r = r\n    @property\n    def area(self): return 3.14 * self._r**2\nc = Circle(5)\nprint(round(c.area, 2))","78.5",?"property accessed like attribute"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 42
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(4201,42,"aptitude","How many ways to choose 3 students from a group of 8?",
      "56","168","24","336","a")); // C(8,3)=56
    addM(mcq(4202,42,"aptitude","Find next: 1, 5, 14, 30, 55, __",
      "75","91","84","80","b")); // sum of squares
    addM(mcq(4203,42,"technical","Quick sort's worst-case time complexity is:",
      "O(n log n)","O(n)","O(n^2)","O(log n)","c"));
    addM(mcq(4204,42,"technical","What is the purpose of the 'finally' block in exception handling?",
      "Executes only on error","Executes only on success","Always executes regardless of exception","Reraises exception","c"));
    addM(mcq(4205,42,"hr","How do you handle stress during a product release?",
      "Panic and escalate everything","Stay calm, focus on blockers, communicate status","Work in isolation","Deny there is stress","b"));

    addC(io(42001,42,"Merge Two Sorted Arrays","Merge two sorted arrays into one sorted array.",
      ?"1 3 5\n2 4 6",?"1 2 3 4 5 6",?"Two-pointer merge"));
    addC(ef(42002,42,"Quick Sort Bug","Fix the pivot selection.",
      "def quick_sort(a):\n    if len(a) <= 1: return a\n    pivot = a[0]\n    left = [x for x in a if x < pivot]\n    right = [x for x in a if x > pivot]\n    return quick_sort(left) + [pivot] + quick_sort(right)","Elements equal to pivot are lost; use x >= pivot or include pivot separately",?"x > pivot misses duplicates"));
    addC(op(42003,42,"Chained Methods","What is printed?",
      "result = ' hello world '.strip().title().replace(' ', '_')\nprint(result)","Hello_World",?"strip then title-case then replace spaces"));
    addC(io(42004,42,"Longest Common Prefix","Find the longest common prefix among a list of strings.",
      ?"flower flow flight",?"fl",?"Compare char by char across all strings"));
    addC(op(42005,42,"__repr__ vs __str__","What is printed?",
      "class P:\n    def __str__(self): return 'str'\n    def __repr__(self): return 'repr'\np = P()\nprint(str(p))\nprint(repr(p))","str\nrepr",?"str uses __str__, repr uses __repr__"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 43
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(4301,43,"aptitude","A committee of 4 is chosen from 6 men and 4 women. Probability exactly 2 women?",
      "3/7","6/14","3/7","Both a and c","d")); // C(4,2)*C(6,2)/C(10,4)=6*15/210=90/210=3/7
    addM(mcq(4302,43,"aptitude","Find next: 3, 7, 15, 31, 63, __",
      "127","126","120","64","a")); // 2^n-1
    addM(mcq(4303,43,"technical","Which tree traversal gives a sorted sequence for a BST?",
      "Preorder","Postorder","Inorder","Level-order","c"));
    addM(mcq(4304,43,"technical","In Python, what does 'pass' do?",
      "Skips a loop","Terminates a function","Acts as a placeholder doing nothing","Passes arguments","c"));
    addM(mcq(4305,43,"hr","Your performance review is lower than expected. How do you respond?",
      "Argue with reviewer","Ask for specific examples and a development plan","Ignore and move on","Start looking for another job immediately","b"));

    addC(io(43001,43,"BST Insert","Insert values into a BST and print inorder traversal.",
      ?"5 3 7 1 4",?"1 3 4 5 7",?"Smaller left, larger right"));
    addC(ef(43002,43,"BST Search Bug","Fix BST search.",
      "def search(root, val):\n    if root is None: return False\n    if root.val == val: return True\n    if val < root.val: return search(root.left, val)\n    return search(root.right, val)\n# Error: right child should be root.right","No bug shown; the actual error is if root.val = val: (assignment not comparison)",?"Trick: the code shown is correct; evaluate carefully"));
    addC(op(43003,43,"Sorted Dict","What is printed?",
      "d = {'b':2,'a':1,'c':3}\nfor k in sorted(d):\n    print(k, d[k])","a 1\nb 2\nc 3",?"sorted() on dict iterates sorted keys"));
    addC(io(43004,43,"Valid Parentheses","Check if a string of brackets is valid.",
      ?"({[]})",?"true",?"Use a stack"));
    addC(op(43005,43,"Decorator Pattern","What is printed?",
      "def dec(f):\n    def wrapper(*a, **k):\n        print('before')\n        result = f(*a, **k)\n        print('after')\n        return result\n    return wrapper\n@dec\ndef greet(): print('hello')\ngreet()","before\nhello\nafter",?"Decorator wraps function"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 44
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(4401,44,"aptitude","Number of ways to arrange letters of 'BANANA'?",
      "720","60","120","360","b")); // 6!/(3!2!)=60
    addM(mcq(4402,44,"aptitude","Find next: 0, 1, 8, 27, 64, __",
      "100","125","216","144","b")); // cubes
    addM(mcq(4403,44,"technical","Which algorithm finds the minimum spanning tree?",
      "Dijkstra","Kruskal","Floyd-Warshall","Bellman-Ford","b"));
    addM(mcq(4404,44,"technical","In Python, list.sort() vs sorted(): key difference?",
      "list.sort() returns new list","sorted() sorts in-place","list.sort() is in-place, sorted() returns new list","No difference","c"));
    addM(mcq(4405,44,"hr","How do you stay motivated during repetitive or routine tasks?",
      "Refuse to do them","Focus on long-term goals and find small improvements","Complain frequently","Do the minimum possible","b"));

    addC(io(44001,44,"Kruskal MST","Given edges with weights, find MST total weight.",
      ?"4 nodes\n0-1:10\n0-2:6\n0-3:5\n1-3:15\n2-3:4",?"19",?"Sort edges, union-find: 2-3(4)+0-3(5)+0-1(10)=19"));
    addC(ef(44002,44,"Union Find Bug","Fix union-find path compression.",
      "parent = {}\ndef find(x):\n    if parent[x] != x:\n        parent[x] = find(parent[x])\n    return parent[x]\n# Error: parent must be initialized","parent[x]=x for each x before calling find",?"Initialize parent map first"));
    addC(op(44003,44,"Counter","What is printed?",
      "from collections import Counter\nc = Counter('abracadabra')\nprint(c.most_common(2))","[('a', 5), ('b', 2)]",?"a appears 5 times, b appears 2 times"));
    addC(io(44004,44,"Topological Sort","Topological sort of a DAG.",
      ?"5 nodes: 5->2, 5->0, 4->0, 4->1, 2->3, 3->1",?"5 4 2 3 1 0 (or valid variant)",?"DFS-based or Kahn's algorithm"));
    addC(op(44005,44,"Context Manager","What is printed?",
      "class CM:\n    def __enter__(self): print('enter'); return self\n    def __exit__(self,*a): print('exit')\nwith CM() as c:\n    print('inside')","enter\ninside\nexit",?"with statement calls __enter__ and __exit__"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 45
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(4501,45,"aptitude","Standard deviation measures:",
      "Central value","Spread of data","Maximum value","Skewness","b"));
    addM(mcq(4502,45,"aptitude","Find next: 1, 4, 10, 20, 35, __",
      "56","55","50","60","a")); // tetrahedral numbers
    addM(mcq(4503,45,"technical","The time complexity of inserting into a balanced BST is:",
      "O(1)","O(n)","O(log n)","O(n log n)","c"));
    addM(mcq(4504,45,"technical","What does the 'yield' keyword produce in Python?",
      "A regular function","A class method","A generator object","A lambda","c"));
    addM(mcq(4505,45,"hr","A project you are leading is at risk. How do you communicate this to leadership?",
      "Wait until it's certain","Communicate early with risks, impact, and mitigation plan","Solve it yourself without telling anyone","Blame resource constraints only","b"));

    addC(io(45001,45,"Longest Increasing Subsequence","Find the length of the LIS.",
      ?"10 9 2 5 3 7 101 18",?"4",?"LIS: 2 3 7 101 (length 4)"));
    addC(ef(45002,45,"DP LIS Bug","Fix the LIS DP.",
      "def lis(arr):\n    n=len(arr)\n    dp=[1]*n\n    for i in range(1,n):\n        for j in range(i):\n            if arr[j]<arr[i]:\n                dp[i]=max(dp[i], dp[j]+1)\n    return dp[n]","dp[n] is index out of range; should be max(dp)",?"Return max of dp array not dp[n]"));
    addC(op(45003,45,"Generator Pipeline","What is printed?",
      "def evens(n):\n    for i in range(n):\n        if i%2==0: yield i\nprint(list(evens(6)))","[0, 2, 4]",?"Yields even numbers from 0 to 5"));
    addC(io(45004,45,"Edit Distance","Find minimum edit distance (Levenshtein) between two strings.",
      ?"kitten sitting",?"3",?"DP: substitute k->s, substitute e->i, insert g"));
    addC(op(45005,45,"Dataclass","What is printed?",
      "from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int\np = Point(3, 4)\nprint(p)","Point(x=3, y=4)",?"dataclass auto-generates __repr__"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 46
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(4601,46,"aptitude","In how many ways can 3 boys and 3 girls sit alternately in a row?",
      "72","144","36","12","a")); // 3!*3!*2=72
    addM(mcq(4602,46,"aptitude","Find next: 6, 24, 60, 120, 210, __",
      "336","350","280","300","a")); // n(n+1)(n+2)/1 products
    addM(mcq(4603,46,"technical","A trie data structure is primarily used for:",
      "Sorting numbers","Prefix-based string searching","Graph traversal","Hash collision resolution","b"));
    addM(mcq(4604,46,"technical","Which sorting algorithm is stable by default?",
      "Quick Sort","Heap Sort","Merge Sort","Shell Sort","c"));
    addM(mcq(4606,46,"hr","You disagree with a design decision in a code review. How do you raise it?",
      "Reject the PR without explanation","Raise it constructively with technical reasoning and alternatives","Stay quiet to avoid conflict","Escalate to management directly","b"));

    addC(io(46001,46,"Trie Insert Search","Insert words into a trie and search for a prefix.",
      ?"insert: apple apply apt\nsearch prefix: ap",?"true",?"Follow characters in trie"));
    addC(ef(46002,46,"Trie Bug","Fix the trie search.",
      "class Trie:\n    def __init__(self): self.ch={}\n    def insert(self,w):\n        node=self\n        for c in w: node=node.ch.setdefault(c,Trie())\n        node.end=True\n    def search(self,w):\n        node=self\n        for c in w:\n            if c not in node: return False\n            node=node[c]\n        return True","node.ch should be used; 'c not in node' should be 'c not in node.ch'",?"Access children dict correctly"));
    addC(op(46003,46,"Deque","What is the output?",
      "from collections import deque\nd = deque([1,2,3])\nd.appendleft(0)\nd.append(4)\nprint(list(d))","[0, 1, 2, 3, 4]",?"appendleft adds to front, append to back"));
    addC(io(46004,46,"Word Frequency Top-3","Find top 3 most frequent words in text.",
      ?"the cat sat on the mat the cat",?"the:3 cat:2 sat:1",?"Count and sort"));
    addC(op(46005,46,"Named Tuple","What is printed?",
      "from collections import namedtuple\nPoint = namedtuple('Point',['x','y'])\np = Point(1,2)\nprint(p.x + p.y)","3",?"namedtuple fields accessed by name"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 47
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(4701,47,"aptitude","A bag has 5 white and 4 black balls. 2 drawn with replacement. P(both white)?",
      "25/81","20/72","5/18","10/36","a")); // (5/9)^2=25/81
    addM(mcq(4702,47,"aptitude","Find next: 14, 19, 29, 44, 64, __",
      "84","89","90","94","b")); // diff: 5,10,15,20,25
    addM(mcq(4703,47,"technical","What is Big-O of accessing an element by index in an array?",
      "O(log n)","O(n)","O(1)","O(n log n)","c"));
    addM(mcq(4704,47,"technical","Which pattern ensures only one instance of a class exists?",
      "Factory","Observer","Singleton","Prototype","c"));
    addM(mcq(4705,47,"hr","You are asked to estimate a task with many unknowns. How do you handle this?",
      "Refuse to estimate","Give a very precise number to appear confident","Provide a range with assumptions and flag risks","Estimate the minimum and exceed expectations","c"));

    addC(io(47001,47,"Implement Singleton","Implement a thread-safe Singleton class.",
      ?"two calls to getInstance()",?"Both return same object",?"Use a class variable and check if already instantiated"));
    addC(ef(47002,47,"Singleton Bug","Fix the Singleton.",
      "class Singleton:\n    _instance = None\n    def get_instance():\n        if Singleton._instance is None:\n            Singleton._instance = Singleton()\n        return Singleton._instance","get_instance should be a classmethod with @classmethod decorator and cls parameter",?"Missing @classmethod"));
    addC(op(47003,47,"Slot","What is printed?",
      "class A:\n    __slots__ = ['x']\n    def __init__(self, v): self.x = v\na = A(10)\nprint(a.x)","10",?"__slots__ restricts attributes but x is allowed"));
    addC(io(47004,47,"Coin Change","Minimum coins to make amount N.",
      ?"coins=[1,5,10] amount=27",?"4",?"10+10+5+1+1 = 5 coins... actually 10+10+5+1+1=5 coins; DP: 10+10+5+2*1=4 coins"));
    addC(op(47005,47,"Abstract Class","What is printed?",
      "from abc import ABC, abstractmethod\nclass Shape(ABC):\n    @abstractmethod\n    def area(self): pass\nclass Square(Shape):\n    def __init__(self,s): self.s=s\n    def area(self): return self.s**2\nprint(Square(4).area())","16",?"Concrete class implements abstract method"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 48
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(4801,48,"aptitude","Variance of [2, 4, 4, 4, 5, 5, 7, 9] is:",
      "2","4","8","6","b")); // mean=5, variance=4
    addM(mcq(4802,48,"aptitude","Find next: 2, 3, 5, 7, 11, 13, __",
      "14","15","17","16","c")); // primes
    addM(mcq(4803,48,"technical","Which traversal algorithm explores all neighbors before going deeper?",
      "DFS","BFS","Dijkstra","A*","b"));
    addM(mcq(4804,48,"technical","REST API HTTP method for updating a resource partially?",
      "PUT","POST","PATCH","DELETE","c"));
    addM(mcq(4805,48,"hr","Your team has a conflict about technical approach. How do you resolve it?",
      "Impose your own approach","Let the conflict resolve itself","Facilitate a discussion, evaluate options objectively, reach consensus","Always defer to the most senior person","c"));

    addC(io(48001,48,"Graph BFS Levels","BFS on undirected graph, print nodes by level.",
      ?"0-1, 0-2, 1-3, 2-4 start=0",?"Level 0: 0\nLevel 1: 1 2\nLevel 2: 3 4",?"Track depth in BFS queue"));
    addC(ef(48002,48,"DFS Bug","Fix this DFS.",
      "def dfs(graph, start, visited=set()):\n    visited.add(start)\n    print(start)\n    for n in graph[start]:\n        if n not in visited:\n            dfs(graph, n)","Default mutable set is shared; use visited=None and initialize inside",?"Mutable default arg persists across calls"));
    addC(op(48003,48,"Regex Match","What is printed?",
      "import re\nresult = re.findall(r'\\d+', 'abc 123 def 456')\nprint(result)","['123', '456']",?"\\d+ matches one or more digits"));
    addC(io(48004,48,"Max Subarray","Find the maximum sum subarray (Kadane's algorithm).",
      ?"-2 1 -3 4 -1 2 1 -5 4",?"6",?"Max subarray [4,-1,2,1] = 6"));
    addC(op(48005,48,"Class Inheritance MRO","What is printed?",
      "class A:\n    def hello(self): print('A')\nclass B(A):\n    def hello(self): print('B')\nclass C(B): pass\nC().hello()","B",?"MRO: C -> B -> A, B.hello found first"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 49
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(4901,49,"aptitude","A box has 10 items, 3 defective. Probability that 2 drawn items are both defective?",
      "1/15","3/45","1/10","3/10","a")); // C(3,2)/C(10,2)=3/45=1/15
    addM(mcq(4902,49,"aptitude","Find next: 6, 11, 21, 36, 56, __",
      "71","81","76","86","b")); // diff: 5,10,15,20,25 → +25=81
    addM(mcq(4903,49,"technical","The CAP theorem in distributed systems states you can have at most:",
      "Availability and Partition Tolerance","Consistency and Availability","Two of three: Consistency, Availability, Partition Tolerance","All three always","c"));
    addM(mcq(4904,49,"technical","Which Python module is used for multithreading?",
      "asyncio","threading","multiprocessing","subprocess","b"));
    addM(mcq(4905,49,"hr","How do you handle a situation where your workload is unsustainable?",
      "Work through it silently and burn out","Have an honest conversation with manager about capacity","Quit","Deliver poor quality work","b"));

    addC(io(49001,49,"Dijkstra's Algorithm","Find shortest distances from source node 0.",
      ?"4 nodes\n0-1:1, 0-2:4, 1-2:2, 1-3:5, 2-3:1",?"0:0 1:1 2:3 3:4",?"Greedy: pick min distance node each step"));
    addC(ef(49002,49,"Thread Race Condition","Identify the problem.",
      "import threading\ncounter = 0\ndef inc():\n    global counter\n    for _ in range(1000): counter += 1\nthreads = [threading.Thread(target=inc) for _ in range(10)]\nfor t in threads: t.start()\nfor t in threads: t.join()\nprint(counter)","Race condition: counter += 1 is not atomic; use threading.Lock()",?"Protect shared state with a lock"));
    addC(op(49003,49,"Async Await","What is printed?",
      "import asyncio\nasync def main():\n    print('start')\n    await asyncio.sleep(0)\n    print('end')\nasyncio.run(main())","start\nend",?"await yields control then resumes"));
    addC(io(49004,49,"LRU Cache","Implement an LRU cache with capacity 2.",
      ?"put(1,1) put(2,2) get(1) put(3,3) get(2) put(4,4) get(1) get(3) get(4)",?"1 -1 -1 3 4",?"Evict least recently used when capacity exceeded"));
    addC(op(49005,49,"functools reduce","What is printed?",
      "from functools import reduce\nresult = reduce(lambda a,b: a*b, [1,2,3,4,5])\nprint(result)","120",?"1*2*3*4*5=120"));

    // ══════════════════════════════════════════════════════════════════════════
    // LEVEL 50
    // ══════════════════════════════════════════════════════════════════════════
    addM(mcq(5001,50,"aptitude","Birthday problem: minimum people for >50% chance two share a birthday?",
      "183","23","365","50","b"));
    addM(mcq(5002,50,"aptitude","Find next: 1, 2, 6, 24, 120, __",
      "620","720","600","700","b")); // factorials
    addM(mcq(5003,50,"technical","Which data structure supports O(1) average insert, delete, and search?",
      "BST","Heap","Hash Table","Sorted Array","c"));
    addM(mcq(5004,50,"technical","The SOLID principle 'S' stands for:",
      "Single Responsibility Principle","Separation of Logic","Static Object Linking","Synchronized Dependencies","a"));
    addM(mcq(5005,50,"hr","You are promoted to lead a team that includes your former peers. How do you establish credibility?",
      "Assert authority immediately","Lead by example, be transparent, listen, and support the team","Avoid making decisions","Micromanage every task","b"));

    addC(io(50001,50,"Shortest Path BFS","BFS shortest path in unweighted graph.",
      ?"6 nodes: 0-1,0-2,1-3,2-3,3-4,4-5 source=0 dest=5",?"4",?"BFS level = shortest path"));
    addC(ef(50002,50,"Bellman-Ford Bug","Fix the relaxation count.",
      "def bellman(graph, src, V):\n    dist=[float('inf')]*V\n    dist[src]=0\n    for _ in range(V):\n        for u,v,w in graph:\n            if dist[u]+w < dist[v]:\n                dist[v]=dist[u]+w\n    return dist","Should iterate V-1 times not V; V iterations would detect negative cycle, not find shortest path",?"Relax edges V-1 times for correctness"));
    addC(op(50003,50,"Multiple Inheritance","What is printed?",
      "class A:\n    def greet(self): return 'A'\nclass B(A):\n    def greet(self): return 'B'\nclass C(A):\n    def greet(self): return 'C'\nclass D(B,C): pass\nprint(D().greet())","B",?"MRO: D -> B -> C -> A; B.greet found first"));
    addC(io(50004,50,"N-Queens","Count solutions for N-Queens problem.",
      ?"4",?"2",?"Backtracking: two solutions for N=4"));
    addC(op(50005,50,"Descriptor Protocol","What is printed?",
      "class NonNeg:\n    def __set_name__(self,o,n): self.n=n\n    def __get__(self,o,t): return o.__dict__.get(self.n,0)\n    def __set__(self,o,v):\n        if v<0: raise ValueError\n        o.__dict__[self.n]=v\nclass T:\n    x=NonNeg()\nt=T()\nt.x=5\nprint(t.x)","5",?"Descriptor __set__ validates then stores"));
  };
}
