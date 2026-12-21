import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { createActor } from "../backend";
import { CodingChallengeType } from "../backend";
import type {
  CodingAnswer,
  CodingChallenge,
  LevelAttempt,
  LevelInfo,
  McqAnswer,
  McqQuestion,
  UserProgressPublic,
  UserStats,
} from "../types/game";

// ─── Static level data (client-side fallback) ──────────────────────────────────

const LEVEL_TITLES: string[] = [
  "Getting Started",
  "Variables & Types",
  "Control Flow",
  "Functions & Scope",
  "Arrays & Objects",
  "Algorithms Intro",
  "Sorting Basics",
  "Searching Strategies",
  "Recursion Fundamentals",
  "Linked Lists",
  "Stacks & Queues",
  "Trees & Graphs",
  "Hash Maps",
  "Dynamic Programming",
  "Greedy Algorithms",
  "Divide & Conquer",
  "Bit Manipulation",
  "String Algorithms",
  "Two Pointers",
  "Sliding Window",
  "Binary Search",
  "Heap & Priority Queue",
  "Trie Structures",
  "Graph BFS",
  "Graph DFS",
  "Topological Sort",
  "Union-Find",
  "Segment Trees",
  "Fenwick Trees",
  "Backtracking",
  "System Design Basics",
  "API Design",
  "Database Fundamentals",
  "SQL Queries",
  "Normalization",
  "Indexing Strategies",
  "Transactions & ACID",
  "CAP Theorem",
  "Caching Strategies",
  "Load Balancing",
  "Microservices",
  "Message Queues",
  "Event-Driven Design",
  "REST vs GraphQL",
  "Authentication Methods",
  "Authorization & Roles",
  "Encryption Basics",
  "Networking Fundamentals",
  "HTTP & WebSockets",
  "CDN & Edge Computing",
  "HR: Communication",
  "HR: Teamwork",
  "HR: Leadership",
  "HR: Conflict Resolution",
  "HR: Problem Solving",
  "HR: Time Management",
  "HR: Adaptability",
  "HR: Work Ethic",
  "HR: Goal Setting",
  "HR: Feedback Culture",
  "OOP Principles",
  "SOLID Principles",
  "Design Patterns",
  "Creational Patterns",
  "Structural Patterns",
  "Behavioral Patterns",
  "Functional Programming",
  "Concurrency Basics",
  "Multithreading",
  "Async Programming",
  "Memory Management",
  "Garbage Collection",
  "Compiler Design",
  "Parsing Techniques",
  "OS Fundamentals",
  "Process Scheduling",
  "File Systems",
  "Virtual Memory",
  "Docker & Containers",
  "Kubernetes Basics",
  "CI/CD Pipelines",
  "Testing Strategies",
  "Unit Testing",
  "Integration Testing",
  "Performance Testing",
  "Code Review",
  "Clean Code",
  "Refactoring",
  "Technical Debt",
  "Agile & Scrum",
  "Git & Version Control",
  "Advanced Algorithms",
  "NP-Completeness",
  "Approximation Algorithms",
  "Randomized Algorithms",
  "Competitive Programming",
  "Interview Simulation",
  "Mock Interview I",
  "Mock Interview II",
  "Final Challenge",
  "Grand Master",
];

export function generateStaticLevels(): LevelInfo[] {
  return Array.from({ length: 100 }, (_, i) => ({
    levelId: BigInt(i + 1),
    title: LEVEL_TITLES[i] ?? `Level ${i + 1}`,
    mcqCount: BigInt(5),
    codingCount: BigInt(5),
    timeLimitSeconds: BigInt(300),
    isUnlocked: i === 0,
  }));
}

// ─── Static MCQ question bank ──────────────────────────────────────────────────

// Pool of MCQ questions per topic. We pick 5 per level deterministically.
const MCQ_POOL: Array<Omit<McqQuestion, "id" | "levelId">> = [
  // Aptitude
  {
    question: "What is the time complexity of bubble sort in the worst case?",
    category: "aptitude",
    options: [
      { id: "a", text: "O(n)" },
      { id: "b", text: "O(n log n)" },
      { id: "c", text: "O(n²)" },
      { id: "d", text: "O(log n)" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "Bubble sort compares adjacent elements and swaps them — in the worst case (reverse-sorted array) it needs n passes of n comparisons, giving O(n²) time complexity.",
  },
  {
    question:
      "If a train travels 60 km in 45 minutes, what is its speed in km/h?",
    category: "aptitude",
    options: [
      { id: "a", text: "60 km/h" },
      { id: "b", text: "80 km/h" },
      { id: "c", text: "90 km/h" },
      { id: "d", text: "75 km/h" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "Speed = Distance ÷ Time. 45 minutes = 0.75 hours. Speed = 60 ÷ 0.75 = 80 km/h.",
  },
  {
    question: "Which data structure uses LIFO (Last In, First Out)?",
    category: "aptitude",
    options: [
      { id: "a", text: "Queue" },
      { id: "b", text: "Stack" },
      { id: "c", text: "Linked List" },
      { id: "d", text: "Tree" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "A Stack follows LIFO — the last element pushed is the first one popped. Think of a stack of plates. A Queue uses FIFO (First In, First Out).",
  },
  {
    question:
      "A number is divisible by 9 if the sum of its digits is divisible by:",
    category: "aptitude",
    options: [
      { id: "a", text: "3" },
      { id: "b", text: "6" },
      { id: "c", text: "9" },
      { id: "d", text: "18" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "Divisibility rule for 9: a number is divisible by 9 if and only if the sum of all its digits is divisible by 9. E.g., 729 → 7+2+9=18 → 18÷9=2 ✓",
  },
  {
    question: "What is the output of 2^10?",
    category: "aptitude",
    options: [
      { id: "a", text: "512" },
      { id: "b", text: "1024" },
      { id: "c", text: "2048" },
      { id: "d", text: "256" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "2^10 = 1024. This is a fundamental value in computing — it represents 1 Kibibyte (1 KiB). Powers of 2: 2^8=256, 2^9=512, 2^10=1024.",
  },
  {
    question: "Which sorting algorithm has O(n log n) average case complexity?",
    category: "aptitude",
    options: [
      { id: "a", text: "Bubble Sort" },
      { id: "b", text: "Insertion Sort" },
      { id: "c", text: "Merge Sort" },
      { id: "d", text: "Selection Sort" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "Merge Sort divides the array in half recursively (log n levels) and merges in O(n) per level, giving O(n log n) in all cases. Bubble, Insertion, and Selection Sort are all O(n²) average.",
  },
  {
    question: "What is the binary representation of decimal 13?",
    category: "aptitude",
    options: [
      { id: "a", text: "1010" },
      { id: "b", text: "1101" },
      { id: "c", text: "1011" },
      { id: "d", text: "1110" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "13 in binary: 13 = 8+4+1 = 1×2³ + 1×2² + 0×2¹ + 1×2⁰ = 1101. Quick check: 1101 = 8+4+0+1 = 13 ✓",
  },
  {
    question:
      "How many comparisons does binary search make in the worst case for n=16?",
    category: "aptitude",
    options: [
      { id: "a", text: "16" },
      { id: "b", text: "8" },
      { id: "c", text: "4" },
      { id: "d", text: "5" },
    ],
    correctOptionId: "d",
    points: BigInt(10),
    explanation:
      "Binary search worst case = ⌊log₂(n)⌋ + 1 comparisons. For n=16: log₂(16)=4, so worst case = 4+1 = 5 comparisons.",
  },
  {
    question:
      "A pipe fills a tank in 6 hours. How much of the tank is filled in 2 hours?",
    category: "aptitude",
    options: [
      { id: "a", text: "1/4" },
      { id: "b", text: "1/3" },
      { id: "c", text: "1/2" },
      { id: "d", text: "2/3" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "In 6 hours the pipe fills 1 tank. In 1 hour it fills 1/6. In 2 hours: 2 × (1/6) = 2/6 = 1/3 of the tank.",
  },
  {
    question: "If log₂(x) = 5, what is x?",
    category: "aptitude",
    options: [
      { id: "a", text: "16" },
      { id: "b", text: "32" },
      { id: "c", text: "64" },
      { id: "d", text: "10" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "log₂(x) = 5 means 2⁵ = x. 2⁵ = 2×2×2×2×2 = 32. Verify: log₂(32) = 5 ✓",
  },
  // HR
  {
    question: "How should you handle a disagreement with your team lead?",
    category: "hr",
    options: [
      { id: "a", text: "Ignore it and follow orders" },
      { id: "b", text: "Escalate immediately to HR" },
      { id: "c", text: "Discuss privately with respect and focus on facts" },
      { id: "d", text: "Complain to other team members" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "Addressing disagreements privately and respectfully shows professionalism and builds trust. Immediate escalation or complaining to peers damages working relationships.",
  },
  {
    question: "What is the best way to handle a tight deadline?",
    category: "hr",
    options: [
      { id: "a", text: "Work overtime without informing anyone" },
      {
        id: "b",
        text: "Prioritize tasks and communicate progress proactively",
      },
      { id: "c", text: "Ask for more time without explaining" },
      { id: "d", text: "Skip testing to deliver faster" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "Proactive communication and prioritization are key under pressure. Stakeholders need visibility into progress, and skipping testing creates technical debt and bugs.",
  },
  {
    question: "What does 'active listening' mean in a professional context?",
    category: "hr",
    options: [
      { id: "a", text: "Taking notes of everything said" },
      { id: "b", text: "Interrupting to show engagement" },
      { id: "c", text: "Fully concentrating and responding thoughtfully" },
      { id: "d", text: "Agreeing with everything the speaker says" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "Active listening means giving full attention, understanding the message, and responding meaningfully — not just note-taking or nodding along without understanding.",
  },
  {
    question: "Describe the STAR method used in behavioral interviews.",
    category: "hr",
    options: [
      { id: "a", text: "Situation, Task, Action, Result" },
      { id: "b", text: "Strategy, Timeline, Approach, Review" },
      { id: "c", text: "Skills, Training, Achievements, Roles" },
      { id: "d", text: "Scope, Target, Accomplishment, Rating" },
    ],
    correctOptionId: "a",
    points: BigInt(10),
    explanation:
      "STAR = Situation, Task, Action, Result. It structures behavioral answers: describe the context, your responsibility, what you did, and the outcome. Interviewers love this format.",
  },
  {
    question:
      "What is the most professional response to constructive criticism?",
    category: "hr",
    options: [
      { id: "a", text: "Defend your work immediately" },
      { id: "b", text: "Ignore the feedback if you disagree" },
      { id: "c", text: "Thank the person and ask clarifying questions" },
      { id: "d", text: "Complain to a colleague later" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "Thanking the reviewer shows maturity and openness to growth. Asking clarifying questions shows you take feedback seriously and want to improve.",
  },
  {
    question: "What does KPI stand for in a professional environment?",
    category: "hr",
    options: [
      { id: "a", text: "Key Performance Indicator" },
      { id: "b", text: "Key Process Integration" },
      { id: "c", text: "Knowledge and Performance Index" },
      { id: "d", text: "Key Personnel Information" },
    ],
    correctOptionId: "a",
    points: BigInt(10),
    explanation:
      "KPI = Key Performance Indicator — a measurable value that shows how effectively a person or team is achieving objectives. Examples: customer satisfaction score, deployment frequency.",
  },
  {
    question: "How do you demonstrate ownership in your work?",
    category: "hr",
    options: [
      { id: "a", text: "Blame others when things go wrong" },
      { id: "b", text: "Take responsibility for outcomes and follow through" },
      { id: "c", text: "Only focus on assigned tasks" },
      { id: "d", text: "Avoid extra responsibilities" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "Ownership means holding yourself accountable for results — both successes and failures. It also means proactively solving problems even beyond your immediate scope.",
  },
  {
    question: "When joining a new team, what is the best approach?",
    category: "hr",
    options: [
      { id: "a", text: "Immediately suggest changing existing processes" },
      { id: "b", text: "Listen, observe, and ask thoughtful questions first" },
      { id: "c", text: "Keep to yourself for the first few months" },
      { id: "d", text: "Compete with team members to prove your skills" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "Understanding the team's culture, processes, and pain points before proposing changes builds credibility. Listening first shows respect and leads to better, more informed suggestions.",
  },
  // Technical
  {
    question: "What does OOP stand for?",
    category: "technical",
    options: [
      { id: "a", text: "Object-Oriented Programming" },
      { id: "b", text: "Open-Oriented Processing" },
      { id: "c", text: "Optimized Object Protocol" },
      { id: "d", text: "Operational Output Pipeline" },
    ],
    correctOptionId: "a",
    points: BigInt(10),
    explanation:
      "OOP = Object-Oriented Programming — a paradigm based on objects that bundle state (fields) and behavior (methods). Core pillars: encapsulation, inheritance, polymorphism, abstraction.",
  },
  {
    question:
      "Which principle states a class should have only one reason to change?",
    category: "technical",
    options: [
      { id: "a", text: "Open/Closed Principle" },
      { id: "b", text: "Liskov Substitution Principle" },
      { id: "c", text: "Single Responsibility Principle" },
      { id: "d", text: "Interface Segregation Principle" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "Single Responsibility Principle (SRP) — each class should have exactly one reason to change, meaning it should handle only one responsibility. This makes code easier to maintain and test.",
  },
  {
    question: "Which HTTP method is used to update a resource partially?",
    category: "technical",
    options: [
      { id: "a", text: "PUT" },
      { id: "b", text: "PATCH" },
      { id: "c", text: "POST" },
      { id: "d", text: "DELETE" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "PATCH is used for partial updates — only send the fields you want to change. PUT replaces the entire resource. POST creates a new resource.",
  },
  {
    question: "What does SQL stand for?",
    category: "technical",
    options: [
      { id: "a", text: "Structured Query Language" },
      { id: "b", text: "Simple Query Layer" },
      { id: "c", text: "System Query Logic" },
      { id: "d", text: "Secure Question List" },
    ],
    correctOptionId: "a",
    points: BigInt(10),
    explanation:
      "SQL = Structured Query Language — the standard language for managing relational databases. Used to query, insert, update, and delete data, and to define database schemas.",
  },
  {
    question: "Which of the following is a NoSQL database?",
    category: "technical",
    options: [
      { id: "a", text: "MySQL" },
      { id: "b", text: "PostgreSQL" },
      { id: "c", text: "MongoDB" },
      { id: "d", text: "Oracle" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "MongoDB is a document-oriented NoSQL database that stores data as JSON-like BSON documents. MySQL, PostgreSQL, and Oracle are all relational (SQL) databases.",
  },
  {
    question: "What is a deadlock in multithreading?",
    category: "technical",
    options: [
      { id: "a", text: "When a thread runs infinitely" },
      { id: "b", text: "When two threads wait on each other indefinitely" },
      { id: "c", text: "When memory is not freed" },
      { id: "d", text: "When a process is killed" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "A deadlock occurs when Thread A holds resource X and waits for Y, while Thread B holds Y and waits for X — neither can proceed. Prevention strategies include lock ordering and timeouts.",
  },
  {
    question:
      "Which design pattern creates objects without specifying exact class?",
    category: "technical",
    options: [
      { id: "a", text: "Observer" },
      { id: "b", text: "Decorator" },
      { id: "c", text: "Factory Method" },
      { id: "d", text: "Adapter" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "The Factory Method pattern defines an interface for creating objects but lets subclasses decide which class to instantiate. This decouples object creation from the code that uses the objects.",
  },
  {
    question: "What is the purpose of a load balancer?",
    category: "technical",
    options: [
      { id: "a", text: "To compress network traffic" },
      {
        id: "b",
        text: "To distribute incoming requests across multiple servers",
      },
      { id: "c", text: "To encrypt data in transit" },
      { id: "d", text: "To cache database queries" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "A load balancer distributes incoming traffic across multiple servers to prevent any single server from being overwhelmed. This improves availability, fault tolerance, and scalability.",
  },
  {
    question: "What does 'idempotent' mean in REST APIs?",
    category: "technical",
    options: [
      { id: "a", text: "The operation is safe to repeat with the same result" },
      { id: "b", text: "The operation cannot be undone" },
      { id: "c", text: "The operation is asynchronous" },
      { id: "d", text: "The operation requires authentication" },
    ],
    correctOptionId: "a",
    points: BigInt(10),
    explanation:
      "Idempotent operations produce the same result no matter how many times they're called. GET, PUT, and DELETE are idempotent. POST is not — calling it multiple times creates multiple resources.",
  },
  {
    question: "What is a primary key in a relational database?",
    category: "technical",
    options: [
      { id: "a", text: "A key that links two tables" },
      { id: "b", text: "A unique identifier for each row in a table" },
      { id: "c", text: "The most frequently queried column" },
      { id: "d", text: "A key that cannot be null or empty" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "A primary key uniquely identifies each row in a table. It must be unique and non-null. A table can have only one primary key but can have multiple unique constraints.",
  },
  {
    question: "What does 'polymorphism' mean in OOP?",
    category: "technical",
    options: [
      { id: "a", text: "Hiding internal state" },
      { id: "b", text: "One interface, many implementations" },
      { id: "c", text: "Inheriting from multiple classes" },
      { id: "d", text: "Creating multiple objects" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "Polymorphism = 'many forms'. The same interface (method name) can work on different types. Example: a draw() method on Circle, Square, and Triangle objects all behave differently but share the same interface.",
  },
  {
    question: "Which Git command creates a new branch and switches to it?",
    category: "technical",
    options: [
      { id: "a", text: "git branch new-feature" },
      { id: "b", text: "git checkout new-feature" },
      { id: "c", text: "git checkout -b new-feature" },
      { id: "d", text: "git switch --create new-feature" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "git checkout -b new-feature creates and switches in one command. Note: git switch --create new-feature also works in modern Git, but git checkout -b is the classic, widely-used form.",
  },
  {
    question: "What does the 'D' in SOLID stand for?",
    category: "technical",
    options: [
      { id: "a", text: "Dependency Inversion Principle" },
      { id: "b", text: "Data Abstraction Principle" },
      { id: "c", text: "Derived Class Principle" },
      { id: "d", text: "Dynamic Dispatch Principle" },
    ],
    correctOptionId: "a",
    points: BigInt(10),
    explanation:
      "D = Dependency Inversion Principle: high-level modules should not depend on low-level modules — both should depend on abstractions. This makes systems more flexible and testable.",
  },
  {
    question: "What is a race condition?",
    category: "technical",
    options: [
      { id: "a", text: "Two functions running at the same speed" },
      {
        id: "b",
        text: "Output depends on the non-deterministic timing of concurrent threads",
      },
      { id: "c", text: "An algorithm competing with another in performance" },
      { id: "d", text: "A loop with no exit condition" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "A race condition occurs when multiple threads access shared data concurrently and the outcome depends on execution order. Fix with synchronization primitives like mutexes or atomic operations.",
  },
  {
    question: "Which HTTP status code means 'Unauthorized'?",
    category: "technical",
    options: [
      { id: "a", text: "400" },
      { id: "b", text: "403" },
      { id: "c", text: "401" },
      { id: "d", text: "404" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "401 Unauthorized means authentication is required but was not provided or failed. 403 Forbidden means authenticated but not authorized. 400 is Bad Request, 404 is Not Found.",
  },
  {
    question: "What is the difference between '==' and '===' in JavaScript?",
    category: "technical",
    options: [
      { id: "a", text: "No difference, both check value and type" },
      { id: "b", text: "'==' checks value only; '===' checks value and type" },
      { id: "c", text: "'===' checks value only; '==' checks value and type" },
      { id: "d", text: "'==' is invalid in modern JavaScript" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "'==' performs type coercion: 0 == '0' is true. '===' is strict equality: 0 === '0' is false. Always prefer '===' to avoid unexpected coercion bugs.",
  },
  {
    question: "What does 'DRY' stand for in software engineering?",
    category: "technical",
    options: [
      { id: "a", text: "Don't Repeat Yourself" },
      { id: "b", text: "Do Repeat Yearly" },
      { id: "c", text: "Direct Routing Yield" },
      { id: "d", text: "Dependency Reduction Yield" },
    ],
    correctOptionId: "a",
    points: BigInt(10),
    explanation:
      "DRY = Don't Repeat Yourself. Every piece of knowledge should have a single, authoritative representation. Duplication leads to inconsistency when requirements change — fix it in one place, not ten.",
  },
  {
    question: "What is a foreign key?",
    category: "technical",
    options: [
      { id: "a", text: "A key imported from another database" },
      { id: "b", text: "A field referencing the primary key of another table" },
      { id: "c", text: "A key used for encryption" },
      { id: "d", text: "A composite key with multiple columns" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "A foreign key is a column (or set of columns) that references the primary key of another table, enforcing referential integrity. Example: orders.customer_id references customers.id.",
  },
  {
    question: "What is the purpose of a mutex?",
    category: "technical",
    options: [
      { id: "a", text: "To create multiple threads" },
      { id: "b", text: "To prevent concurrent access to a shared resource" },
      { id: "c", text: "To speed up thread execution" },
      { id: "d", text: "To allocate memory for threads" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "A mutex (mutual exclusion lock) ensures only one thread can access a shared resource at a time. The thread that locks it must unlock it, preventing race conditions.",
  },
  {
    question: "Which is NOT a feature of functional programming?",
    category: "technical",
    options: [
      { id: "a", text: "Immutability" },
      { id: "b", text: "Pure functions" },
      { id: "c", text: "Shared mutable state" },
      { id: "d", text: "Higher-order functions" },
    ],
    correctOptionId: "c",
    points: BigInt(10),
    explanation:
      "Shared mutable state is the opposite of functional programming. FP embraces immutability, pure functions (no side effects), and higher-order functions to make code predictable and testable.",
  },
  {
    question: "What is a hash collision?",
    category: "technical",
    options: [
      { id: "a", text: "When two hash functions are combined" },
      { id: "b", text: "When two different keys produce the same hash value" },
      { id: "c", text: "When a hash table is full" },
      { id: "d", text: "When a hash function returns null" },
    ],
    correctOptionId: "b",
    points: BigInt(10),
    explanation:
      "A hash collision occurs when two different inputs produce the same hash output. Handled via chaining (linked list at each bucket) or open addressing (probing for next empty slot).",
  },
];

/**
 * Deterministically pick 5 unique MCQ questions for a given level.
 * Each level gets a different slice of the pool based on its id.
 */
export function generateStaticMcqs(levelId: bigint): McqQuestion[] {
  const n = Number(levelId);
  const pool = MCQ_POOL;
  const total = pool.length;
  const start = ((n - 1) * 5) % total;
  const result: McqQuestion[] = [];
  for (let i = 0; i < 5; i++) {
    const idx = (start + i) % total;
    const q = pool[idx];
    result.push({
      ...q,
      id: BigInt(n * 100 + i + 1),
      levelId: BigInt(n),
    });
  }
  return result;
}

// ─── Static Coding Challenges bank ────────────────────────────────────────────

const CODING_POOL: Array<Omit<CodingChallenge, "id" | "levelId">> = [
  // ── Level 1 ──────────────────────────────────────────────────────────────────
  {
    title: "Sum of Two Numbers",
    description:
      "Write a function that returns the sum of two integers a and b. Given a=3, b=5, what is the output?",
    codeSnippet: "def add(a, b):\n    return a + b\n\nprint(add(3, 5))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "a=3, b=5",
    sampleOutput: "8",
    hint: "Simply apply the + operator.",
    points: BigInt(15),
    options: [
      { id: "A", text: "8" },
      { id: "B", text: "35" },
      { id: "C", text: "53" },
      { id: "D", text: "Error" },
    ],
    correctOptionId: "A",
    explanation:
      "add(3, 5) returns 3 + 5 = 8. The + operator adds two integers, not concatenates them (no quotes around the numbers).",
  },
  {
    title: "Predict: Negative Index",
    description: "What does the following Python code print?",
    codeSnippet: "x = [1, 2, 3]\nprint(x[-1])",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "3",
    hint: "Negative indexing starts from the end of the list.",
    points: BigInt(15),
    options: [
      { id: "A", text: "3" },
      { id: "B", text: "-1" },
      { id: "C", text: "1" },
      { id: "D", text: "IndexError" },
    ],
    correctOptionId: "A",
    explanation:
      "In Python, x[-1] returns the last element. For [1, 2, 3], the last element is 3. Negative indices count from the end: -1 = last, -2 = second-to-last, etc.",
  },
  {
    title: "Infinite Recursion Bug",
    description:
      "Identify the error in the following JavaScript function that should return the factorial of n.",
    codeSnippet:
      "function factorial(n) {\n  if (n == 0) return 1;\n  return n * factorial(n);\n}",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput: "factorial(n) should be factorial(n - 1)",
    hint: "Look at the recursive call argument.",
    points: BigInt(15),
    options: [
      { id: "A", text: "factorial(n) should be factorial(n - 1)" },
      { id: "B", text: "The base case should be n == 1, not n == 0" },
      { id: "C", text: "return should use BigInt for large numbers" },
      { id: "D", text: "The function name is misspelled" },
    ],
    correctOptionId: "A",
    explanation:
      "factorial(n) calls itself with the same argument n, causing infinite recursion and a stack overflow. The fix is factorial(n - 1) to make progress toward the base case.",
  },
  {
    title: "Reverse a String Output",
    description: "What does this Python code print?",
    codeSnippet: "s = 'hello'\nprint(s[::-1])",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "s = 'hello'",
    sampleOutput: "olleh",
    hint: "s[::-1] is Python slice syntax for reversing a sequence.",
    points: BigInt(15),
    options: [
      { id: "A", text: "olleh" },
      { id: "B", text: "hello" },
      { id: "C", text: "['o','l','l','e','h']" },
      { id: "D", text: "TypeError" },
    ],
    correctOptionId: "A",
    explanation:
      "s[::-1] uses slice notation with step -1, which traverses the string backwards. 'hello' reversed character by character gives 'olleh'.",
  },
  {
    title: "FizzBuzz Output",
    description: "What is the output of the following code for i from 1 to 5?",
    codeSnippet:
      "for i in range(1, 6):\n    if i % 15 == 0: print('FizzBuzz')\n    elif i % 3 == 0: print('Fizz')\n    elif i % 5 == 0: print('Buzz')\n    else: print(i)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "1\n2\nFizz\n4\nBuzz",
    hint: "Check divisibility carefully for each number.",
    points: BigInt(15),
    options: [
      { id: "A", text: "1\n2\nFizz\n4\nBuzz" },
      { id: "B", text: "Fizz\n2\n3\n4\nBuzz" },
      { id: "C", text: "1\n2\n3\n4\n5" },
      { id: "D", text: "1\n2\nFizz\nBuzz\n5" },
    ],
    correctOptionId: "A",
    explanation:
      "i=1→1, i=2→2, i=3→Fizz (3%3==0), i=4→4, i=5→Buzz (5%5==0). None of 1–5 is divisible by 15, so FizzBuzz never appears.",
  },

  // ── Level 2 ──────────────────────────────────────────────────────────────────
  {
    title: "Max in Array Output",
    description: "What does this Python code print?",
    codeSnippet: "arr = [3, 1, 4, 1, 5, 9, 2, 6]\nprint(max(arr))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "9",
    hint: "Python's built-in max() returns the largest element.",
    points: BigInt(15),
    options: [
      { id: "A", text: "9" },
      { id: "B", text: "6" },
      { id: "C", text: "5" },
      { id: "D", text: "3" },
    ],
    correctOptionId: "A",
    explanation:
      "max([3, 1, 4, 1, 5, 9, 2, 6]) iterates all elements and returns 9, which is the largest value in the list.",
  },
  {
    title: "Off-By-One Bug",
    description:
      "The following code should print numbers 1 through 5. Find the bug.",
    codeSnippet: "for i in range(0, 5):\n    print(i)",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput: "range(0, 5) should be range(1, 6)",
    hint: "Python range is exclusive on the upper bound.",
    points: BigInt(15),
    options: [
      { id: "A", text: "range(0, 5) should be range(1, 6)" },
      { id: "B", text: "print(i) should be print(i+1)" },
      { id: "C", text: "range(0, 5) should be range(1, 5)" },
      { id: "D", text: "There is no bug" },
    ],
    correctOptionId: "A",
    explanation:
      "range(0, 5) produces [0,1,2,3,4]. To print 1–5, use range(1, 6) — start at 1 and end before 6. Python's range upper bound is exclusive.",
  },
  {
    title: "Count Vowels Output",
    description: "What does this code print?",
    codeSnippet:
      "def count_vowels(s):\n    return sum(1 for c in s if c in 'aeiou')\nprint(count_vowels('hello world'))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "s = 'hello world'",
    sampleOutput: "3",
    hint: "Count only lowercase a, e, i, o, u.",
    points: BigInt(15),
    options: [
      { id: "A", text: "3" },
      { id: "B", text: "4" },
      { id: "C", text: "2" },
      { id: "D", text: "5" },
    ],
    correctOptionId: "A",
    explanation:
      "'hello world' has vowels: e, o, o — that's 3. The 'l', 'h', 'w', 'r', 'd' and the space are not vowels. Count: h(0)+e(1)+l+l+o(2)+' '+w+o(3)+r+l+d = 3.",
  },
  {
    title: "Variable Swap Output",
    description: "What does the following code output?",
    codeSnippet: "a = 5\nb = 10\na, b = b, a\nprint(a, b)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "10 5",
    hint: "Python supports tuple unpacking for swapping variables.",
    points: BigInt(15),
    options: [
      { id: "A", text: "10 5" },
      { id: "B", text: "5 10" },
      { id: "C", text: "5 5" },
      { id: "D", text: "10 10" },
    ],
    correctOptionId: "A",
    explanation:
      "Python evaluates the right-hand side (b, a) = (10, 5) first, then assigns: a=10, b=5. This is tuple unpacking — a clean, Pythonic way to swap without a temp variable.",
  },
  {
    title: "Null Check Bug",
    description:
      "Identify and fix the bug in this Java method that retrieves the length of a string.",
    codeSnippet: "public int getLength(String s) {\n    return s.length();\n}",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput: "Missing null check: add if (s == null) return 0;",
    hint: "What happens if s is null?",
    points: BigInt(15),
    options: [
      { id: "A", text: "Missing null check: add if (s == null) return 0;" },
      { id: "B", text: "Should use s.size() instead of s.length()" },
      { id: "C", text: "Return type should be long, not int" },
      { id: "D", text: "No bug — the code is correct" },
    ],
    correctOptionId: "A",
    explanation:
      "Calling s.length() when s is null throws a NullPointerException. Add a guard: if (s == null) return 0; before calling the method. This is a very common Java pitfall.",
  },

  // ── Level 3 ──────────────────────────────────────────────────────────────────
  {
    title: "Fibonacci Output",
    description: "What does fib(6) return with this implementation?",
    codeSnippet:
      "def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\nprint(fib(6))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "n=6",
    sampleOutput: "8",
    hint: "F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8",
    points: BigInt(15),
    options: [
      { id: "A", text: "8" },
      { id: "B", text: "13" },
      { id: "C", text: "5" },
      { id: "D", text: "6" },
    ],
    correctOptionId: "A",
    explanation:
      "Tracing fib(6): iterations advance (a,b) as (0,1)→(1,1)→(1,2)→(2,3)→(3,5)→(5,8)→(8,13). After 6 iterations, a=8. So fib(6)=8.",
  },
  {
    title: "Dictionary get() Output",
    description: "What does this Python code print?",
    codeSnippet: "d = {'a': 1, 'b': 2, 'c': 3}\nprint(d.get('d', 0))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "0",
    hint: "dict.get(key, default) returns default when key is not found.",
    points: BigInt(15),
    options: [
      { id: "A", text: "0" },
      { id: "B", text: "None" },
      { id: "C", text: "KeyError" },
      { id: "D", text: "3" },
    ],
    correctOptionId: "A",
    explanation:
      "dict.get('d', 0) looks for key 'd'. Since it doesn't exist in {'a':1,'b':2,'c':3}, it returns the default value 0 instead of raising a KeyError.",
  },
  {
    title: "Two Sum Approach",
    description:
      "What is the best time complexity for finding two indices in an array that sum to a target?",
    codeSnippet:
      "# Given nums=[2,7,11,15] target=9\n# Return indices of the two numbers adding to target",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "nums=[2,7,11,15], target=9",
    sampleOutput: "[0, 1]",
    hint: "Use a hash map to store visited values and their indices.",
    points: BigInt(15),
    options: [
      { id: "A", text: "[0, 1]" },
      { id: "B", text: "[1, 2]" },
      { id: "C", text: "[0, 2]" },
      { id: "D", text: "[2, 3]" },
    ],
    correctOptionId: "A",
    explanation:
      "nums[0]+nums[1] = 2+7 = 9 which equals target. So the answer is [0, 1]. A hash map approach finds this in O(n) by storing each value and checking if (target - current) was seen before.",
  },
  {
    title: "Indentation Bug",
    description: "Find the syntax error in the following Python function.",
    codeSnippet: "def is_even(n):\nreturn n % 2 == 0",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput: "return statement must be indented inside the function body",
    hint: "Python uses indentation to define code blocks.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "return statement must be indented inside the function body",
      },
      { id: "B", text: "% operator is not valid for even check" },
      { id: "C", text: "Function needs a return type annotation" },
      { id: "D", text: "== 0 should be != 0" },
    ],
    correctOptionId: "A",
    explanation:
      "Python uses indentation (whitespace) instead of braces to define code blocks. The return statement must be indented by at least 4 spaces to be inside the function. Missing indentation causes an IndentationError.",
  },
  {
    title: "Palindrome Logic",
    description: "What does this code print for 'racecar'?",
    codeSnippet:
      "def is_palindrome(s):\n    return s == s[::-1]\nprint(is_palindrome('racecar'))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "s = 'racecar'",
    sampleOutput: "True",
    hint: "Compare the string with its reverse.",
    points: BigInt(15),
    options: [
      { id: "A", text: "True" },
      { id: "B", text: "False" },
      { id: "C", text: "'racecar'" },
      { id: "D", text: "1" },
    ],
    correctOptionId: "A",
    explanation:
      "'racecar' reversed is 'racecar' (same string). So s == s[::-1] is True. A palindrome reads the same forwards and backwards.",
  },

  // ── Level 4 ──────────────────────────────────────────────────────────────────
  {
    title: "Closure Counter Output",
    description: "What does the following JavaScript code print?",
    codeSnippet:
      "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst c = makeCounter();\nconsole.log(c());\nconsole.log(c());",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "1\n2",
    hint: "The inner function closes over the 'count' variable in its outer scope.",
    points: BigInt(15),
    options: [
      { id: "A", text: "1\n2" },
      { id: "B", text: "0\n1" },
      { id: "C", text: "1\n1" },
      { id: "D", text: "2\n2" },
    ],
    correctOptionId: "A",
    explanation:
      "Each call to c() increments count and returns the new value. First call: count goes from 0→1, returns 1. Second call: count goes from 1→2, returns 2. The closure keeps count alive.",
  },
  {
    title: "Binary Search Result",
    description:
      "What does binary_search([1,3,5,7,9], 7) return with this implementation?",
    codeSnippet:
      "def binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target: return mid\n        elif arr[mid] < target: lo = mid + 1\n        else: hi = mid - 1\n    return -1\nprint(binary_search([1,3,5,7,9], 7))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "arr=[1,3,5,7,9], target=7",
    sampleOutput: "3",
    hint: "Maintain low and high pointers; check the middle element each iteration.",
    points: BigInt(15),
    options: [
      { id: "A", text: "3" },
      { id: "B", text: "4" },
      { id: "C", text: "7" },
      { id: "D", text: "-1" },
    ],
    correctOptionId: "A",
    explanation:
      "arr=[1,3,5,7,9]. lo=0,hi=4. mid=2→arr[2]=5<7→lo=3. mid=3→arr[3]=7==target→return 3. Index 3 holds value 7.",
  },
  {
    title: "Array Mutation Bug",
    description:
      "This JavaScript function should return a new sorted array without modifying the original. Find the bug.",
    codeSnippet: "function sortedCopy(arr) {\n  return arr.sort();\n}",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "arr.sort() mutates the original; fix: return [...arr].sort()",
    hint: "Does Array.sort() modify the original array?",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "arr.sort() mutates the original; fix: return [...arr].sort()",
      },
      { id: "B", text: "sort() should take a comparator function" },
      { id: "C", text: "The function should use Array.from(arr)" },
      { id: "D", text: "No bug — sort returns a new array" },
    ],
    correctOptionId: "A",
    explanation:
      "Array.prototype.sort() sorts in-place and returns the same reference. The original array is mutated. To avoid mutation, copy first: [...arr].sort() or arr.slice().sort().",
  },
  {
    title: "Linked List Node Output",
    description: "What does this Python code output?",
    codeSnippet:
      "class Node:\n    def __init__(self, val):\n        self.val = val\n        self.next = None\n\na = Node(1)\nb = Node(2)\na.next = b\nprint(a.next.val)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "2",
    hint: "Follow the .next pointer from node a.",
    points: BigInt(15),
    options: [
      { id: "A", text: "2" },
      { id: "B", text: "1" },
      { id: "C", text: "None" },
      { id: "D", text: "AttributeError" },
    ],
    correctOptionId: "A",
    explanation:
      "a.next points to node b. b.val is 2. So a.next.val = 2. This is a basic linked list traversal: follow the next pointer and read the value.",
  },
  {
    title: "Stack peek/pop Output",
    description:
      "After push(1), push(2), push(3), what does peek() return, then pop()?",
    codeSnippet:
      "class Stack:\n    def __init__(self): self.items = []\n    def push(self, x): self.items.append(x)\n    def pop(self): return self.items.pop()\n    def peek(self): return self.items[-1]\n\ns = Stack()\ns.push(1); s.push(2); s.push(3)\nprint(s.peek(), s.pop())",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "push(1), push(2), push(3)",
    sampleOutput: "peek: 3, pop: 3",
    hint: "Use list.append() for push and list.pop() for pop.",
    points: BigInt(15),
    options: [
      { id: "A", text: "peek: 3, pop: 3" },
      { id: "B", text: "peek: 1, pop: 1" },
      { id: "C", text: "peek: 3, pop: 2" },
      { id: "D", text: "peek: 2, pop: 3" },
    ],
    correctOptionId: "A",
    explanation:
      "After three pushes, items=[1,2,3]. peek() returns items[-1]=3 without removing. pop() removes and returns items[-1]=3. Both return 3 (LIFO — last in, first out).",
  },

  // ── Level 5 ──────────────────────────────────────────────────────────────────
  {
    title: "List Comprehension Output",
    description: "What does this Python code print?",
    codeSnippet: "result = [x*2 for x in range(5)]\nprint(result)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "[0, 2, 4, 6, 8]",
    hint: "range(5) gives 0,1,2,3,4 and each is multiplied by 2.",
    points: BigInt(15),
    options: [
      { id: "A", text: "[0, 2, 4, 6, 8]" },
      { id: "B", text: "[2, 4, 6, 8, 10]" },
      { id: "C", text: "[1, 2, 3, 4, 5]" },
      { id: "D", text: "[0, 1, 2, 3, 4]" },
    ],
    correctOptionId: "A",
    explanation:
      "range(5) = [0,1,2,3,4]. Multiplying each by 2: 0*2=0, 1*2=2, 2*2=4, 3*2=6, 4*2=8. Result: [0, 2, 4, 6, 8].",
  },
  {
    title: "String Format Bug",
    description: "Find the bug in this Python code that should greet the user.",
    codeSnippet: "name = 'Alice'\nprint('Hello, ' + name + '!')",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "name = 'Alice'",
    sampleOutput: "Hello, Alice!",
    hint: "String concatenation with + works when all parts are strings.",
    points: BigInt(15),
    options: [
      { id: "A", text: "Hello, Alice!" },
      { id: "B", text: "Hello, name!" },
      { id: "C", text: "TypeError" },
      { id: "D", text: "Hello, + name + !" },
    ],
    correctOptionId: "A",
    explanation:
      "All operands are strings ('Hello, ', name='Alice', '!'). String concatenation produces 'Hello, Alice!'. No bug here — the code is correct.",
  },
  {
    title: "Mutable Default Argument Bug",
    description:
      "Identify the bug in this Python function that appends to a list.",
    codeSnippet:
      "def append_to(val, lst=[]):\n    lst.append(val)\n    return lst\n\nprint(append_to(1))\nprint(append_to(2))",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "Mutable default argument [] is shared across calls; use lst=None and create list inside",
    hint: "Default arguments are evaluated once at function definition time.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Mutable default argument [] is shared across calls; use lst=None and create list inside",
      },
      { id: "B", text: "lst.append(val) should be lst = lst + [val]" },
      { id: "C", text: "The function should return a copy, not the list" },
      { id: "D", text: "No bug — outputs [1] then [2]" },
    ],
    correctOptionId: "A",
    explanation:
      "Python evaluates default arguments once when the function is defined, not each call. So [] is the same object every call. Second call gives [1, 2], not [2]. Fix: def append_to(val, lst=None): if lst is None: lst = []",
  },
  {
    title: "Dictionary Iteration Output",
    description: "What does this code print?",
    codeSnippet:
      "scores = {'Alice': 90, 'Bob': 85}\nfor name, score in scores.items():\n    print(f'{name}: {score}')",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "Alice: 90\nBob: 85",
    hint: "dict.items() yields (key, value) tuples.",
    points: BigInt(15),
    options: [
      { id: "A", text: "Alice: 90\nBob: 85" },
      { id: "B", text: "('Alice', 90)\n('Bob', 85)" },
      { id: "C", text: "Alice\nBob" },
      { id: "D", text: "90\n85" },
    ],
    correctOptionId: "A",
    explanation:
      "scores.items() returns key-value pairs. The f-string f'{name}: {score}' formats them as 'Alice: 90' and 'Bob: 85'. Dicts preserve insertion order since Python 3.7.",
  },
  {
    title: "TypeError in Addition",
    description:
      "Find the bug in this Python code that should print the sum of a number and a string digit.",
    codeSnippet: "x = 5\ny = '3'\nprint(x + y)",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput: "TypeError: y must be converted to int first: int(y)",
    hint: "Python does not implicitly convert types.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "TypeError: y must be converted to int first: int(y)",
      },
      { id: "B", text: "Output is '53' (string concatenation)" },
      { id: "C", text: "x should be str(x) to concatenate" },
      { id: "D", text: "No bug — prints 8" },
    ],
    correctOptionId: "A",
    explanation:
      "x is an int (5), y is a string ('3'). Python raises TypeError: unsupported operand type(s) for +: 'int' and 'str'. Fix: print(x + int(y)) to convert y to int first.",
  },

  // ── Level 6 ──────────────────────────────────────────────────────────────────
  {
    title: "Lambda Output",
    description: "What does this Python code print?",
    codeSnippet:
      "square = lambda x: x ** 2\nresult = list(map(square, [1, 2, 3, 4]))\nprint(result)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "[1, 4, 9, 16]",
    hint: "map() applies the function to each element.",
    points: BigInt(15),
    options: [
      { id: "A", text: "[1, 4, 9, 16]" },
      { id: "B", text: "[2, 4, 6, 8]" },
      { id: "C", text: "[1, 2, 3, 4]" },
      { id: "D", text: "map object" },
    ],
    correctOptionId: "A",
    explanation:
      "lambda x: x**2 squares each element. map() applies it to [1,2,3,4]: 1²=1, 2²=4, 3²=9, 4²=16. list() converts the map object to a list.",
  },
  {
    title: "Scope Bug",
    description:
      "Find the bug in this Python code that tries to modify a global variable.",
    codeSnippet:
      "count = 0\ndef increment():\n    count += 1\nincrement()\nprint(count)",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "UnboundLocalError: need 'global count' declaration inside increment()",
    hint: "Python treats any assigned variable as local unless declared global.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "UnboundLocalError: need 'global count' declaration inside increment()",
      },
      { id: "B", text: "count is read-only and cannot be modified" },
      { id: "C", text: "increment() should return count" },
      { id: "D", text: "No bug — prints 1" },
    ],
    correctOptionId: "A",
    explanation:
      "When Python sees count += 1 inside increment(), it treats count as a local variable. But it has no local value yet, so it raises UnboundLocalError. Fix: add 'global count' at the top of increment().",
  },
  {
    title: "String Slicing Output",
    description: "What does this Python code print?",
    codeSnippet: "s = 'Python'\nprint(s[1:4])",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "yth",
    hint: "Slicing s[start:end] is inclusive of start but exclusive of end.",
    points: BigInt(15),
    options: [
      { id: "A", text: "yth" },
      { id: "B", text: "Pyt" },
      { id: "C", text: "ytho" },
      { id: "D", text: "thon" },
    ],
    correctOptionId: "A",
    explanation:
      "'Python'[1:4] extracts characters at indices 1, 2, 3. P=0, y=1, t=2, h=3, o=4, n=5. Indices 1–3 give 'y', 't', 'h' → 'yth'.",
  },
  {
    title: "Recursion Depth",
    description: "What does this recursive code return for count_down(3)?",
    codeSnippet:
      "def count_down(n):\n    if n == 0:\n        return 'done'\n    return str(n) + ' ' + count_down(n - 1)\nprint(count_down(3))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "n=3",
    sampleOutput: "3 2 1 done",
    hint: "Each recursive call prepends n to the result of the next call.",
    points: BigInt(15),
    options: [
      { id: "A", text: "3 2 1 done" },
      { id: "B", text: "done 1 2 3" },
      { id: "C", text: "1 2 3 done" },
      { id: "D", text: "3 done" },
    ],
    correctOptionId: "A",
    explanation:
      "count_down(3) = '3 ' + count_down(2) = '3 2 ' + count_down(1) = '3 2 1 ' + count_down(0) = '3 2 1 done'. Each level prepends its number.",
  },
  {
    title: "Missing Return Bug",
    description:
      "Find the bug in this JavaScript function that should double a number.",
    codeSnippet:
      "function double(n) {\n  const result = n * 2;\n}\nconsole.log(double(5));",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "Missing return statement: add return result; before closing brace",
    hint: "JavaScript functions return undefined by default.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Missing return statement: add return result; before closing brace",
      },
      { id: "B", text: "n * 2 should be n + n" },
      { id: "C", text: "const should be let" },
      { id: "D", text: "No bug — prints 10" },
    ],
    correctOptionId: "A",
    explanation:
      "JavaScript functions implicitly return undefined if no return statement is present. The result is computed but never returned. Fix: add return result; or directly return n * 2;",
  },

  // ── Level 7 ──────────────────────────────────────────────────────────────────
  {
    title: "Tuple Immutability",
    description: "What happens when this Python code runs?",
    codeSnippet: "t = (1, 2, 3)\nt[0] = 10\nprint(t)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "TypeError: 'tuple' object does not support item assignment",
    hint: "Tuples are immutable in Python.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "TypeError: 'tuple' object does not support item assignment",
      },
      { id: "B", text: "(10, 2, 3)" },
      { id: "C", text: "(1, 2, 3)" },
      { id: "D", text: "AttributeError" },
    ],
    correctOptionId: "A",
    explanation:
      "Tuples are immutable — once created, their elements cannot be changed. t[0] = 10 raises TypeError. To modify, convert to list first: lst = list(t); lst[0] = 10; t = tuple(lst).",
  },
  {
    title: "for…of vs for…in Bug",
    description:
      "Find the bug in this JavaScript code that should print each array value.",
    codeSnippet:
      "const arr = [10, 20, 30];\nfor (const i in arr) {\n  console.log(i);\n}",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "for...in iterates keys (indices '0','1','2'), not values; use for...of",
    hint: "for...in iterates over enumerable property keys.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "for...in iterates keys (indices '0','1','2'), not values; use for...of",
      },
      { id: "B", text: "const should be let in the loop" },
      { id: "C", text: "console.log(i) should be console.log(arr[i])" },
      { id: "D", text: "No bug — prints 10, 20, 30" },
    ],
    correctOptionId: "A",
    explanation:
      "for...in iterates over keys (property names). For arrays, keys are index strings: '0', '1', '2'. To iterate values, use for...of: for (const val of arr) { console.log(val); }",
  },
  {
    title: "Set Deduplication Output",
    description: "What does this Python code print?",
    codeSnippet: "nums = [1, 2, 2, 3, 3, 3, 4]\nprint(len(set(nums)))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "4",
    hint: "A set contains only unique elements.",
    points: BigInt(15),
    options: [
      { id: "A", text: "4" },
      { id: "B", text: "7" },
      { id: "C", text: "3" },
      { id: "D", text: "{1, 2, 3, 4}" },
    ],
    correctOptionId: "A",
    explanation:
      "set([1,2,2,3,3,3,4]) = {1,2,3,4} (duplicates removed). len({1,2,3,4}) = 4. Sets are unordered collections of unique elements.",
  },
  {
    title: "Generator Expression",
    description: "What does this Python code print?",
    codeSnippet: "total = sum(x**2 for x in range(1, 4))\nprint(total)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "14",
    hint: "range(1,4) gives 1,2,3. Sum their squares.",
    points: BigInt(15),
    options: [
      { id: "A", text: "14" },
      { id: "B", text: "9" },
      { id: "C", text: "6" },
      { id: "D", text: "36" },
    ],
    correctOptionId: "A",
    explanation:
      "1²+2²+3² = 1+4+9 = 14. The generator expression x**2 for x in range(1,4) yields 1, 4, 9 and sum() adds them together.",
  },
  {
    title: "Async Bug",
    description: "Find the bug in this JavaScript async function.",
    codeSnippet:
      "async function fetchData() {\n  const data = fetch('https://api.example.com/data');\n  return data.json();\n}",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "Missing await before fetch(); data is a Promise, not a Response",
    hint: "fetch() returns a Promise — you must await it.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Missing await before fetch(); data is a Promise, not a Response",
      },
      { id: "B", text: "fetchData should not be async" },
      { id: "C", text: ".json() should be .text()" },
      { id: "D", text: "No bug — data.json() works on a Promise" },
    ],
    correctOptionId: "A",
    explanation:
      "fetch() returns a Promise. Without await, data is a Promise object, not the actual Response. Calling data.json() on a Promise throws TypeError. Fix: const data = await fetch(...); then return data.json();",
  },

  // ── Level 8 ──────────────────────────────────────────────────────────────────
  {
    title: "Bubble Sort Steps",
    description:
      "After one full pass of bubble sort on [5,3,1,4,2], what does the array look like?",
    codeSnippet:
      "# Bubble sort pass: compare adjacent pairs and swap if left > right\narr = [5, 3, 1, 4, 2]",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "[5, 3, 1, 4, 2]",
    sampleOutput: "[3, 1, 4, 2, 5]",
    hint: "Bubble sort moves the largest element to the end in one pass.",
    points: BigInt(15),
    options: [
      { id: "A", text: "[3, 1, 4, 2, 5]" },
      { id: "B", text: "[1, 2, 3, 4, 5]" },
      { id: "C", text: "[3, 1, 2, 4, 5]" },
      { id: "D", text: "[1, 3, 5, 4, 2]" },
    ],
    correctOptionId: "A",
    explanation:
      "Pass 1: (5,3)→swap→[3,5,1,4,2]; (5,1)→swap→[3,1,5,4,2]; (5,4)→swap→[3,1,4,5,2]; (5,2)→swap→[3,1,4,2,5]. Largest element (5) bubbles to end.",
  },
  {
    title: "Comparison Bug",
    description:
      "Find the bug in this JavaScript that should check if a value is between 1 and 10.",
    codeSnippet: "function inRange(x) {\n  return 1 < x < 10;\n}",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "Chained comparison always evaluates true; use x > 1 && x < 10",
    hint: "JavaScript doesn't support chained comparisons like Python.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Chained comparison always evaluates true; use x > 1 && x < 10",
      },
      { id: "B", text: "Should use >= and <=" },
      { id: "C", text: "x should be a number type" },
      { id: "D", text: "No bug — works correctly" },
    ],
    correctOptionId: "A",
    explanation:
      "In JS, 1 < x < 10 evaluates left-to-right: (1 < x) gives true/false (boolean). Then (true < 10) or (false < 10) is always truthy. Fix: return x > 1 && x < 10;",
  },
  {
    title: "String split Output",
    description: "What does this Python code print?",
    codeSnippet: "s = 'one,two,three'\nprint(s.split(','))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "['one', 'two', 'three']",
    hint: "split(delimiter) breaks the string at each delimiter.",
    points: BigInt(15),
    options: [
      { id: "A", text: "['one', 'two', 'three']" },
      { id: "B", text: "('one', 'two', 'three')" },
      { id: "C", text: "one two three" },
      { id: "D", text: "['one,two,three']" },
    ],
    correctOptionId: "A",
    explanation:
      "str.split(',') splits the string at every comma and returns a list. 'one,two,three'.split(',') gives ['one', 'two', 'three'].",
  },
  {
    title: "List Append vs Extend",
    description: "What does this Python code print?",
    codeSnippet: "a = [1, 2, 3]\na.append([4, 5])\nprint(len(a))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "4",
    hint: "append() adds a single element; the list [4,5] is ONE element.",
    points: BigInt(15),
    options: [
      { id: "A", text: "4" },
      { id: "B", text: "5" },
      { id: "C", text: "3" },
      { id: "D", text: "[1, 2, 3, 4, 5]" },
    ],
    correctOptionId: "A",
    explanation:
      "append([4,5]) adds the list [4,5] as a single element. a becomes [1, 2, 3, [4, 5]]. len(a) = 4. To add elements individually, use extend([4,5]) which gives [1,2,3,4,5] with len=5.",
  },
  {
    title: "Assignment vs Equality Bug",
    description: "Find the bug in this C-style JavaScript conditional.",
    codeSnippet:
      "let x = 5;\nif (x = 10) {\n  console.log('ten');\n} else {\n  console.log('not ten');\n}",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput: "= is assignment not comparison; should be x === 10",
    hint: "Single = assigns a value; == or === compares.",
    points: BigInt(15),
    options: [
      { id: "A", text: "= is assignment not comparison; should be x === 10" },
      { id: "B", text: "Prints 'not ten' because x is 5" },
      { id: "C", text: "let should be const" },
      { id: "D", text: "No bug — prints 'ten' correctly" },
    ],
    correctOptionId: "A",
    explanation:
      "if (x = 10) assigns 10 to x (truthy), so the if-branch always runs regardless of x's original value. Always use === for comparison in conditions. x was 5 but gets overwritten to 10.",
  },

  // ── Level 9 ──────────────────────────────────────────────────────────────────
  {
    title: "Ternary Output",
    description: "What does this JavaScript code print?",
    codeSnippet:
      "const age = 20;\nconst status = age >= 18 ? 'adult' : 'minor';\nconsole.log(status);",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "age = 20",
    sampleOutput: "adult",
    hint: "The ternary operator returns the first value if condition is true.",
    points: BigInt(15),
    options: [
      { id: "A", text: "adult" },
      { id: "B", text: "minor" },
      { id: "C", text: "20" },
      { id: "D", text: "true" },
    ],
    correctOptionId: "A",
    explanation:
      "20 >= 18 is true, so the ternary returns 'adult'. The ternary operator works as: condition ? valueIfTrue : valueIfFalse.",
  },
  {
    title: "Off-By-One in Loop",
    description: "Find the bug: this should print indices 0 to 4.",
    codeSnippet: "for (let i = 0; i <= 5; i++) {\n  console.log(i);\n}",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "Loop condition should be i < 5, not i <= 5 (prints 0-5, not 0-4)",
    hint: "The loop should stop before index 5.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Loop condition should be i < 5, not i <= 5 (prints 0-5, not 0-4)",
      },
      { id: "B", text: "i++ should be ++i" },
      { id: "C", text: "let should be const" },
      { id: "D", text: "No bug — prints 0 to 4" },
    ],
    correctOptionId: "A",
    explanation:
      "i <= 5 includes 5, so the loop prints 0,1,2,3,4,5 — six values. To print only 0–4 (five values), use i < 5 which stops when i reaches 5.",
  },
  {
    title: "Truthiness Output",
    description: "What does this Python code print?",
    codeSnippet:
      "values = [0, '', None, False, [], {}, 'hello', 42]\nprint(sum(1 for v in values if v))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "2",
    hint: "In Python, 0, '', None, False, [], {} are all falsy.",
    points: BigInt(15),
    options: [
      { id: "A", text: "2" },
      { id: "B", text: "8" },
      { id: "C", text: "6" },
      { id: "D", text: "3" },
    ],
    correctOptionId: "A",
    explanation:
      "Falsy values: 0, '', None, False, [], {} — that's 6 falsy. Truthy values: 'hello' and 42 — that's 2. sum counts only truthy values, so result is 2.",
  },
  {
    title: "Exponentiation Output",
    description: "What does this Python code print?",
    codeSnippet: "print(2 ** 3 ** 2)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "512",
    hint: "Exponentiation is right-associative: a**b**c = a**(b**c).",
    points: BigInt(15),
    options: [
      { id: "A", text: "512" },
      { id: "B", text: "64" },
      { id: "C", text: "8" },
      { id: "D", text: "6" },
    ],
    correctOptionId: "A",
    explanation:
      "** is right-associative: 2 ** 3 ** 2 = 2 ** (3 ** 2) = 2 ** 9 = 512. If it were left-to-right: (2**3)**2 = 8**2 = 64. Right-associativity is the key insight.",
  },
  {
    title: "Wrong Recursion Base Case",
    description: "Find the bug in this recursive sum function.",
    codeSnippet:
      "def sum_list(lst):\n    if lst == []:\n        return lst\n    return lst[0] + sum_list(lst[1:])",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "Base case should return 0, not lst (empty list), to allow integer addition",
    hint: "The base case return value must match the type expected by the recursive step.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Base case should return 0, not lst (empty list), to allow integer addition",
      },
      { id: "B", text: "lst[1:] should be lst[:-1]" },
      { id: "C", text: "The condition should be len(lst) == 0" },
      { id: "D", text: "No bug — returns correct sum" },
    ],
    correctOptionId: "A",
    explanation:
      "When lst == [], the function returns [] (an empty list). Then lst[0] + [] raises TypeError because you can't add int + list. Fix: return 0 as the base case so integer addition works throughout the recursion.",
  },

  // ── Level 10 ──────────────────────────────────────────────────────────────────
  {
    title: "Zip Output",
    description: "What does this Python code print?",
    codeSnippet:
      "names = ['Alice', 'Bob']\nscores = [95, 87]\nfor n, s in zip(names, scores):\n    print(f'{n}: {s}')",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "Alice: 95\nBob: 87",
    hint: "zip() pairs up elements from two iterables.",
    points: BigInt(15),
    options: [
      { id: "A", text: "Alice: 95\nBob: 87" },
      { id: "B", text: "['Alice', 'Bob']: [95, 87]" },
      { id: "C", text: "Alice Bob\n95 87" },
      { id: "D", text: "('Alice', 95)\n('Bob', 87)" },
    ],
    correctOptionId: "A",
    explanation:
      "zip() pairs elements: ('Alice', 95) and ('Bob', 87). Unpacking with (n, s) gives n='Alice',s=95 then n='Bob',s=87. f-string formats as 'Alice: 95' and 'Bob: 87'.",
  },
  {
    title: "Promise Chain Bug",
    description: "Find the bug in this JavaScript Promise chain.",
    codeSnippet:
      "fetch('/api/data')\n  .then(response => response.json)\n  .then(data => console.log(data));",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "response.json is a method reference, not a call; should be response.json()",
    hint: "Methods must be called with parentheses.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "response.json is a method reference, not a call; should be response.json()",
      },
      { id: "B", text: "fetch needs async/await instead of .then()" },
      { id: "C", text: ".then() chains are deprecated" },
      { id: "D", text: "No bug — .json passes the parser" },
    ],
    correctOptionId: "A",
    explanation:
      "response.json (without parentheses) is a reference to the function, not a call. It passes the function itself (not the parsed data) to the next .then(). Fix: response.json() calls the method and returns a Promise of parsed JSON.",
  },
  {
    title: "Any/All Output",
    description: "What does this Python code print?",
    codeSnippet: "nums = [2, 4, 6, 8, 9]\nprint(all(x % 2 == 0 for x in nums))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "False",
    hint: "all() returns True only if every element passes the condition.",
    points: BigInt(15),
    options: [
      { id: "A", text: "False" },
      { id: "B", text: "True" },
      { id: "C", text: "4" },
      { id: "D", text: "None" },
    ],
    correctOptionId: "A",
    explanation:
      "all() checks if ALL elements satisfy the condition. 9 % 2 == 1 (not 0), so 9 is odd. Since not all are even, all() returns False.",
  },
  {
    title: "Dictionary Update Output",
    description: "What does this Python code print?",
    codeSnippet:
      "a = {'x': 1, 'y': 2}\nb = {'y': 99, 'z': 3}\na.update(b)\nprint(a)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "{'x': 1, 'y': 99, 'z': 3}",
    hint: "update() merges b into a, overwriting duplicate keys.",
    points: BigInt(15),
    options: [
      { id: "A", text: "{'x': 1, 'y': 99, 'z': 3}" },
      { id: "B", text: "{'x': 1, 'y': 2, 'z': 3}" },
      { id: "C", text: "{'x': 1, 'y': 2, 'y': 99, 'z': 3}" },
      { id: "D", text: "{'y': 99, 'z': 3}" },
    ],
    correctOptionId: "A",
    explanation:
      "dict.update() merges b into a. Existing key 'y' is overwritten with b's value (99). New key 'z' is added. Result: {'x': 1, 'y': 99, 'z': 3}.",
  },
  {
    title: "Infinite Loop Bug",
    description: "Find the bug in this while loop that should print 1 to 5.",
    codeSnippet: "i = 1\nwhile i <= 5:\n    print(i)\ni += 1",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "i += 1 is outside the while loop body; must be indented inside",
    hint: "Indentation determines what's inside the loop.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "i += 1 is outside the while loop body; must be indented inside",
      },
      { id: "B", text: "Condition should be i < 5 not i <= 5" },
      { id: "C", text: "i should be initialized to 0" },
      { id: "D", text: "No bug — prints 1 to 5" },
    ],
    correctOptionId: "A",
    explanation:
      "i += 1 is at the same indentation level as while, meaning it runs only after the loop ends (which it never does — infinite loop). It must be indented inside the while block to increment i each iteration.",
  },

  // ── Levels 11–25: Additional challenges ────────────────────────────────────
  {
    title: "Class Inheritance Output",
    description: "What does this Python code print?",
    codeSnippet:
      "class Animal:\n    def speak(self): return 'sound'\nclass Dog(Animal):\n    def speak(self): return 'woof'\nd = Dog()\nprint(d.speak())",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "woof",
    hint: "The child class overrides the parent's method.",
    points: BigInt(15),
    options: [
      { id: "A", text: "woof" },
      { id: "B", text: "sound" },
      { id: "C", text: "Dog.woof" },
      { id: "D", text: "AttributeError" },
    ],
    correctOptionId: "A",
    explanation:
      "Dog overrides speak() from Animal. When d.speak() is called on a Dog instance, Python uses Dog's version (method resolution order). Result: 'woof'.",
  },
  {
    title: "Shallow Copy Bug",
    description:
      "Find the bug in this Python code that should independently copy a list.",
    codeSnippet:
      "original = [[1, 2], [3, 4]]\ncopy = original[:]\ncopy[0][0] = 99\nprint(original[0][0])",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "Shallow copy shares inner lists; original[0][0] is also 99; use copy.deepcopy()",
    hint: "Slicing creates a shallow copy — inner objects are shared.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Shallow copy shares inner lists; original[0][0] is also 99; use copy.deepcopy()",
      },
      { id: "B", text: "Prints 1 — copy is independent" },
      { id: "C", text: "Should use list() constructor instead of [:]" },
      { id: "D", text: "No bug — prints 1" },
    ],
    correctOptionId: "A",
    explanation:
      "original[:] creates a shallow copy — a new outer list, but the inner lists [1,2] and [3,4] are the same objects. Modifying copy[0][0] also modifies original[0][0]. Use import copy; copy.deepcopy(original) for independent copies.",
  },
  {
    title: "Type Coercion Output",
    description: "What does this JavaScript code print?",
    codeSnippet: "console.log([] + []);",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "(empty string)",
    hint: "Arrays are converted to strings before + is applied.",
    points: BigInt(15),
    options: [
      { id: "A", text: "(empty string)" },
      { id: "B", text: "[]" },
      { id: "C", text: "0" },
      { id: "D", text: "NaN" },
    ],
    correctOptionId: "A",
    explanation:
      "[] converts to an empty string ''. So [] + [] = '' + '' = '' (empty string). JavaScript's + operator converts both operands to primitives first when neither is a number.",
  },
  {
    title: "Sorted with Key Output",
    description: "What does this Python code print?",
    codeSnippet:
      "words = ['banana', 'apple', 'cherry']\nprint(sorted(words, key=len))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "['apple', 'banana', 'cherry']",
    hint: "key=len sorts by string length.",
    points: BigInt(15),
    options: [
      { id: "A", text: "['apple', 'banana', 'cherry']" },
      { id: "B", text: "['apple', 'cherry', 'banana']" },
      { id: "C", text: "['cherry', 'banana', 'apple']" },
      { id: "D", text: "['banana', 'apple', 'cherry']" },
    ],
    correctOptionId: "A",
    explanation:
      "len('apple')=5, len('banana')=6, len('cherry')=6. Sorted by length ascending: apple(5), then banana and cherry (both 6 — stable sort preserves banana before cherry). Result: ['apple', 'banana', 'cherry'].",
  },
  {
    title: "Missing Break Bug",
    description:
      "Find the bug in this switch statement that should only print 'two'.",
    codeSnippet:
      "const x = 2;\nswitch(x) {\n  case 1: console.log('one');\n  case 2: console.log('two');\n  case 3: console.log('three');\n}",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "x = 2",
    sampleOutput:
      "Missing break statements; falls through to print 'two' and 'three'",
    hint: "JavaScript switch cases fall through without break.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Missing break statements; falls through to print 'two' and 'three'",
      },
      { id: "B", text: "case should use === not ==" },
      { id: "C", text: "switch needs a default case" },
      { id: "D", text: "No bug — prints only 'two'" },
    ],
    correctOptionId: "A",
    explanation:
      "Without break, JavaScript switch cases fall through. x=2 matches case 2, prints 'two', then falls through to case 3 and prints 'three'. Add break; after each case to stop fall-through.",
  },
  {
    title: "Enumerate Output",
    description: "What does this Python code print?",
    codeSnippet:
      "fruits = ['apple', 'banana', 'cherry']\nfor i, fruit in enumerate(fruits, start=1):\n    print(i, fruit)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "1 apple\n2 banana\n3 cherry",
    hint: "enumerate(start=1) begins counting from 1 instead of 0.",
    points: BigInt(15),
    options: [
      { id: "A", text: "1 apple\n2 banana\n3 cherry" },
      { id: "B", text: "0 apple\n1 banana\n2 cherry" },
      { id: "C", text: "(1, 'apple')\n(2, 'banana')\n(3, 'cherry')" },
      { id: "D", text: "apple\nbanana\ncherry" },
    ],
    correctOptionId: "A",
    explanation:
      "enumerate(fruits, start=1) pairs each element with an index starting at 1. Unpacking (i, fruit) and printing gives '1 apple', '2 banana', '3 cherry'.",
  },
  {
    title: "None Comparison Bug",
    description: "Find the bug in this Python comparison.",
    codeSnippet: "x = None\nif x == None:\n    print('is none')",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "Style bug: should use 'x is None' not 'x == None' (identity vs equality)",
    hint: "None is a singleton — use identity comparison.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Style bug: should use 'x is None' not 'x == None' (identity vs equality)",
      },
      { id: "B", text: "if None: is the correct check" },
      { id: "C", text: "x = None should be x := None" },
      { id: "D", text: "No bug — both work identically" },
    ],
    correctOptionId: "A",
    explanation:
      "While == works for None in practice, PEP 8 and pylint recommend 'is None' because None is a singleton object. 'is' checks identity (same object), '==' checks value equality. A custom class could override __eq__ to equal None.",
  },
  {
    title: "Nested List Comprehension",
    description: "What does this Python code print?",
    codeSnippet:
      "matrix = [[1,2,3],[4,5,6],[7,8,9]]\nflat = [x for row in matrix for x in row]\nprint(flat[:3])",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "[1, 2, 3]",
    hint: "Nested comprehension flattens the 2D list row by row.",
    points: BigInt(15),
    options: [
      { id: "A", text: "[1, 2, 3]" },
      { id: "B", text: "[1, 4, 7]" },
      { id: "C", text: "[[1,2,3]]" },
      { id: "D", text: "[1, 2, 3, 4, 5, 6]" },
    ],
    correctOptionId: "A",
    explanation:
      "The nested comprehension flattens row by row: [1,2,3,4,5,6,7,8,9]. flat[:3] slices the first 3 elements: [1, 2, 3].",
  },
  {
    title: "Prototype Bug",
    description: "Find the bug in this JavaScript constructor function.",
    codeSnippet:
      "function Person(name) {\n  this.name = name;\n}\nconst p = Person('Alice');\nconsole.log(p.name);",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "Missing 'new' keyword: Person('Alice') returns undefined; use new Person('Alice')",
    hint: "Constructor functions require 'new' to create instances.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Missing 'new' keyword: Person('Alice') returns undefined; use new Person('Alice')",
      },
      { id: "B", text: "this.name should be Person.name" },
      { id: "C", text: "Should use class syntax instead" },
      { id: "D", text: "No bug — prints 'Alice'" },
    ],
    correctOptionId: "A",
    explanation:
      "Without new, Person() is a regular function call. this refers to the global object (or undefined in strict mode), not a new instance. The function returns undefined, so p is undefined and p.name throws TypeError. Use new Person('Alice').",
  },
  {
    title: "Reduce Output",
    description: "What does this JavaScript code print?",
    codeSnippet:
      "const nums = [1, 2, 3, 4, 5];\nconst product = nums.reduce((acc, x) => acc * x, 1);\nconsole.log(product);",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "120",
    hint: "reduce multiplies all elements starting from initial value 1.",
    points: BigInt(15),
    options: [
      { id: "A", text: "120" },
      { id: "B", text: "15" },
      { id: "C", text: "24" },
      { id: "D", text: "5" },
    ],
    correctOptionId: "A",
    explanation:
      "reduce with * and initial=1: 1*1=1, 1*2=2, 2*3=6, 6*4=24, 24*5=120. The product of 1×2×3×4×5 = 5! = 120.",
  },
  {
    title: "String join Output",
    description: "What does this Python code print?",
    codeSnippet: "words = ['Hello', 'World', 'Python']\nprint(' '.join(words))",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "Hello World Python",
    hint: "str.join() concatenates list elements with the separator string.",
    points: BigInt(15),
    options: [
      { id: "A", text: "Hello World Python" },
      { id: "B", text: "['Hello', 'World', 'Python']" },
      { id: "C", text: "Hello,World,Python" },
      { id: "D", text: "HelloWorldPython" },
    ],
    correctOptionId: "A",
    explanation:
      "' '.join(words) concatenates the list elements with a space ' ' between each. Result: 'Hello World Python'. join() is called on the separator string, not the list.",
  },
  {
    title: "Walrus Operator Output",
    description: "What does this Python 3.8+ code print?",
    codeSnippet:
      "data = [1, 2, 3, 4, 5, 6]\nif (n := len(data)) > 5:\n    print(f'Long list: {n}')",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "Long list: 6",
    hint: "The walrus operator := assigns and returns the value in one step.",
    points: BigInt(15),
    options: [
      { id: "A", text: "Long list: 6" },
      { id: "B", text: "Long list: 5" },
      { id: "C", text: "Nothing — condition is False" },
      { id: "D", text: "SyntaxError" },
    ],
    correctOptionId: "A",
    explanation:
      "n := len(data) assigns 6 to n AND returns 6. 6 > 5 is True, so the if-block runs. f'Long list: {n}' formats to 'Long list: 6'. The walrus operator avoids calling len() twice.",
  },
  {
    title: "Logical Short-Circuit",
    description: "What does this Python code print?",
    codeSnippet:
      "def side_effect():\n    print('called')\n    return True\n\nresult = False and side_effect()\nprint(result)",
    challengeType: CodingChallengeType.outputPrediction,
    sampleInput: "",
    sampleOutput: "False",
    hint: "and short-circuits: if the first operand is False, the second is never evaluated.",
    points: BigInt(15),
    options: [
      { id: "A", text: "False" },
      { id: "B", text: "called\nTrue" },
      { id: "C", text: "called\nFalse" },
      { id: "D", text: "True" },
    ],
    correctOptionId: "A",
    explanation:
      "Python's 'and' short-circuits: if the left side is False, the right side is never evaluated. So side_effect() is never called ('called' is never printed). result = False. Only 'False' is printed.",
  },
  {
    title: "Copy Reference Bug",
    description:
      "Find the bug in this JavaScript that should create a true copy.",
    codeSnippet:
      "const obj = { name: 'Alice', scores: [10, 20] };\nconst copy = { ...obj };\ncopy.scores.push(30);\nconsole.log(obj.scores.length);",
    challengeType: CodingChallengeType.errorFinding,
    sampleInput: "",
    sampleOutput:
      "Spread {...obj} is shallow; nested arrays/objects are shared — obj.scores.length is 3",
    hint: "Spread operator creates a shallow copy.",
    points: BigInt(15),
    options: [
      {
        id: "A",
        text: "Spread {...obj} is shallow; nested arrays/objects are shared — obj.scores.length is 3",
      },
      { id: "B", text: "No bug — obj.scores.length is 2" },
      { id: "C", text: "Use Object.assign() for deep copies" },
      { id: "D", text: "push() should be concat()" },
    ],
    correctOptionId: "A",
    explanation:
      "Spread syntax {...obj} only copies top-level properties. The 'scores' array is the same reference in both obj and copy. Pushing to copy.scores mutates the same array, so obj.scores.length becomes 3. Fix: use structuredClone(obj) for deep copies.",
  },
];

function shuffleOptions<T extends { id: string; text: string }>(
  options: T[],
  correctOptionId: string | undefined,
  seed: number,
  avoidCorrectId?: string,
): { options: T[]; correctOptionId: string | undefined } {
  if (!options.length || !correctOptionId) return { options, correctOptionId };
  const ids = ["A", "B", "C", "D"];
  let s = seed >>> 0;
  const rand = () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 0x100000000;
  };

  for (let attempt = 0; attempt < 12; attempt++) {
    const arr = options.map((o) => ({ ...o }));
    let rs = (s + attempt * 97) >>> 0;
    const rrand = () => {
      rs = (Math.imul(1664525, rs) + 1013904223) >>> 0;
      return rs / 0x100000000;
    };
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rrand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const correctIndex = arr.findIndex((o) => o.id === correctOptionId);
    const remapped = arr.map((o, i) => ({ ...o, id: ids[i] ?? o.id }));
    const nextCorrectId =
      correctIndex >= 0 ? (ids[correctIndex] ?? correctOptionId) : correctOptionId;
    if (!avoidCorrectId || nextCorrectId !== avoidCorrectId || attempt === 11) {
      return { options: remapped, correctOptionId: nextCorrectId };
    }
  }

  return { options, correctOptionId };
}

/**
 * Deterministically pick 5 unique coding challenges for a given level.
 */
export function generateStaticCodingChallenges(
  levelId: bigint,
): CodingChallenge[] {
  const n = Number(levelId);
  const total = CODING_POOL.length;
  const start = ((n - 1) * 5) % total;
  const result: CodingChallenge[] = [];
  let prevCorrectId: string | undefined;
  for (let i = 0; i < 5; i++) {
    const idx = (start + i) % total;
    const c = CODING_POOL[idx];
    const shuffled = c.options
      ? shuffleOptions(
          c.options,
          c.correctOptionId,
          n * 1000 + idx * 31 + i + 17,
          prevCorrectId,
        )
      : { options: c.options, correctOptionId: c.correctOptionId };
    prevCorrectId = shuffled.correctOptionId;
    result.push({
      ...c,
      ...shuffled,
      id: BigInt(n * 100 + i + 201),
      levelId: BigInt(n),
    });
  }
  return result;
}

// ─── Canister actor ────────────────────────────────────────────────────────────

const rawCanisterId = process.env.CANISTER_BACKEND as string | undefined;
const isValidCanisterId =
  !!rawCanisterId && rawCanisterId !== "aaaaa-aa" && rawCanisterId.length > 5;

const noopUpload = async () => new Uint8Array(0);
const noopDownload = async () => ({ __kind: "None" as const });

function useBackendActor() {
  return useMemo(
    () =>
      isValidCanisterId
        ? createActor(rawCanisterId!, noopUpload, noopDownload as never)
        : null,
    [],
  );
}

/** Level metadata — always returns 100 levels; falls back to static if backend unavailable */
export function useAllLevels() {
  const actor = useBackendActor();
  return useQuery<LevelInfo[]>({
    queryKey: ["allLevels"],
    queryFn: async () => {
      if (!actor) return generateStaticLevels();
      try {
        const result = await actor.getAllLevels();
        if (!result || result.length === 0) return generateStaticLevels();
        return result;
      } catch {
        return generateStaticLevels();
      }
    },
    staleTime: 60_000,
    enabled: true,
  });
}

export function useLevelInfo(levelId: bigint) {
  const actor = useBackendActor();
  return useQuery<LevelInfo>({
    queryKey: ["levelInfo", levelId.toString()],
    queryFn: async () => {
      const n = Number(levelId);
      const fallback: LevelInfo = {
        levelId,
        title: LEVEL_TITLES[n - 1] ?? `Level ${n}`,
        mcqCount: BigInt(5),
        codingCount: BigInt(5),
        timeLimitSeconds: BigInt(300),
        isUnlocked: n === 1,
      };
      if (!actor) return fallback;
      try {
        return await actor.getLevelInfo(levelId);
      } catch {
        return fallback;
      }
    },
    enabled: true,
    staleTime: 60_000,
  });
}

/** MCQ questions — always returns 5 questions; falls back to static if backend unavailable or returns empty */
export function useLevelMcqs(levelId: bigint) {
  const actor = useBackendActor();
  return useQuery<McqQuestion[]>({
    queryKey: ["levelMcqs", levelId.toString()],
    queryFn: async () => {
      if (!actor) return generateStaticMcqs(levelId);
      try {
        const result = await actor.getLevelMcqs(levelId);
        if (!result || result.length === 0) return generateStaticMcqs(levelId);
        return result;
      } catch {
        return generateStaticMcqs(levelId);
      }
    },
    // Always run — static fallback guarantees questions even without canister
    enabled: true,
    staleTime: 60_000,
  });
}

/** Coding challenges — always returns 5 challenges; falls back to static if backend unavailable or returns empty */
export function useLevelCodingChallenges(levelId: bigint) {
  const actor = useBackendActor();
  return useQuery<CodingChallenge[]>({
    queryKey: ["levelCoding", levelId.toString()],
    queryFn: async () => {
      if (!actor) return generateStaticCodingChallenges(levelId);
      try {
        const result = await actor.getLevelCodingChallenges(levelId);
        if (!result || result.length === 0)
          return generateStaticCodingChallenges(levelId);
        return result;
      } catch {
        return generateStaticCodingChallenges(levelId);
      }
    },
    // Always run — static fallback guarantees challenges even without canister
    enabled: true,
    staleTime: 60_000,
  });
}

/** User progress — shorter staleTime since it changes after each submission */
export function useMyProgress() {
  const actor = useBackendActor();
  return useQuery<UserProgressPublic | null>({
    queryKey: ["myProgress"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProgress();
    },
    enabled: !!actor,
    staleTime: 15_000,
  });
}

export function useMyAttempts() {
  const actor = useBackendActor();
  return useQuery<LevelAttempt[]>({
    queryKey: ["myAttempts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAttempts();
    },
    enabled: !!actor,
    staleTime: 15_000,
  });
}

export function useMyBestAttempts() {
  const actor = useBackendActor();
  return useQuery<LevelAttempt[]>({
    queryKey: ["myBestAttempts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBestAttempts();
    },
    enabled: !!actor,
    staleTime: 15_000,
  });
}

export function useLeaderboard() {
  const actor = useBackendActor();
  return useQuery<UserStats[]>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeaderboard();
    },
    enabled: !!actor,
    staleTime: 30_000,
  });
}

export function useSubmitLevelAnswers() {
  const actor = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation<
    LevelAttempt,
    Error,
    {
      levelId: bigint;
      mcqAnswers: McqAnswer[];
      codingAnswers: CodingAnswer[];
      timeTakenSeconds: bigint;
    }
  >({
    mutationFn: async ({
      levelId,
      mcqAnswers,
      codingAnswers,
      timeTakenSeconds,
    }) => {
      if (!actor) {
        // No backend — compute score locally so the results screen still works
        const mcqs = generateStaticMcqs(levelId);
        const challenges = generateStaticCodingChallenges(levelId);
        const mcqScore = mcqAnswers.reduce((sum, ans) => {
          const q = mcqs.find((q) => q.id === ans.questionId);
          return (
            sum + (q && q.correctOptionId === ans.selectedOptionId ? 10 : 0)
          );
        }, 0);
        // Score coding answers: check against correctOptionId if available, else non-empty answer
        const codingScore = codingAnswers.reduce((sum, ans) => {
          const ch = challenges.find((c) => c.id === ans.challengeId);
          if (ch?.correctOptionId) {
            return sum + (ch.correctOptionId === ans.answer ? 10 : 0);
          }
          return sum + (ans.answer.trim().length > 0 ? 8 : 0);
        }, 0);
        const timeBonus = Math.max(
          0,
          Math.round((300 - Number(timeTakenSeconds)) / 10),
        );
        const totalScore = mcqScore + codingScore + timeBonus;
        const passed = totalScore >= 40;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const fakePrincipal = {
          _isPrincipal: true,
          toText: () => "anonymous",
        } as any;
        const attempt: LevelAttempt = {
          levelId,
          userId: fakePrincipal,
          mcqAnswers,
          codingAnswers,
          timeTakenSeconds,
          mcqScore: BigInt(mcqScore),
          codingScore: BigInt(codingScore),
          timeBonus: BigInt(timeBonus),
          totalScore: BigInt(totalScore),
          completedAt: BigInt(Date.now()) * BigInt(1_000_000),
          passed,
        };
        return attempt;
      }
      return actor.submitLevelAnswers(
        levelId,
        mcqAnswers,
        codingAnswers,
        timeTakenSeconds,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProgress"] });
      queryClient.invalidateQueries({ queryKey: ["myAttempts"] });
      queryClient.invalidateQueries({ queryKey: ["myBestAttempts"] });
      queryClient.invalidateQueries({ queryKey: ["allLevels"] });
    },
  });
}
