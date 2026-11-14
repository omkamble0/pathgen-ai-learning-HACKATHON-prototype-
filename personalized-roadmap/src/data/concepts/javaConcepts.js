// src/data/concepts/javaConcepts.js
// Structured concept definitions for Enterprise Java & Distributed Systems

import { VERIFIED_SOURCES } from '../sources.js'

export const javaConcepts = [
  {
    id: 'java-1',
    subject: 'java',
    title: 'JVM Internal Architecture, Memory Model & Garbage Collection',
    difficulty: 'Beginner',
    prerequisites: [],
    estimatedTimeMinutes: 35,
    objectives: [
      'Deconstruct the JVM runtime memory areas: Heap, Metaspace, JVM Stack, and PC Registers',
      'Explain Generational Garbage Collection: Young Gen (Eden, Survivor S0/S1) vs Old Gen (Tenured)',
      'Compare modern low-latency GC algorithms: G1GC vs ZGC and JIT C1/C2 compilation'
    ],
    summary: `The Java Virtual Machine (JVM) executes compiled Java Bytecode (.class) deterministically across hardware platforms through the "Write Once, Run Anywhere" paradigm.

JVM Memory Architecture is bifurcated into:
1. Heap Space (Shared across all threads): Stores object instances. Subdivided into Young Generation (Eden and Survivor spaces S0/S1) and Old Generation (Tenured).
2. Metaspace (Native OS memory): Stores class metadata, bytecode, and method tables (replaced PermGen in Java 8).
3. Thread Stacks (Per-thread): Frame allocation for method calls, local primitive variables, and references.

Garbage Collection operates on the Weak Generational Hypothesis: most objects die shortly after creation. Objects surviving multiple Minor GC cycles are promoted to Tenured space. Modern production workloads rely on G1GC or ZGC for sub-millisecond maximum pause times.`,
    misconceptions: [
      'Misconception: Calling System.gc() immediately forces full garbage collection. Fact: System.gc() is merely a hint to the JVM; the garbage collector is non-deterministic and may ignore the call.',
      'Misconception: Java cannot suffer from memory leaks because it has automatic GC. Fact: Unclosed streams, unbounded static collections, and thread-local variables that are never cleared cause severe memory leaks leading to OutOfMemoryError (OOM).'
    ],
    references: [
      VERIFIED_SOURCES.JAVA_JVM_SPEC
    ],
    examples: [
      {
        language: 'java',
        code: `// JVM Flag optimization for production high-throughput microservices
// java -Xms4g -Xmx4g -XX:+UseG1GC -XX:MaxGCPauseMillis=200 -jar enterprise-app.jar

public class MemoryInspection {
    public static void main(String[] args) {
        Runtime runtime = Runtime.getRuntime();
        long maxMemory = runtime.maxMemory() / (1024 * 1024);
        long allocatedMemory = runtime.totalMemory() / (1024 * 1024);
        System.out.printf("Max Heap: %d MB | Allocated: %d MB%n", maxMemory, allocatedMemory);
    }
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Production G1GC JVM Flag',
      instruction: 'Set the JVM flag to enable the Garbage-First (G1) collector with a 100ms maximum pause target.',
      codeTop: `java -Xms8g -Xmx8g `,
      tokenPlaceholder: `-XX:+UseG1GC -XX:MaxGCPauseMillis=100`,
      codeBottom: ` -jar api.jar`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Where are Java object instances allocated in JVM memory?',
          options: [
            'In the Heap memory space',
            'In the Thread Program Counter (PC) Register',
            'In the CPU L1 cache',
            'In the operating system kernel page table'
          ],
          correctIndex: 0,
          explanation: 'All object instances in Java reside on the Heap; reference pointers pointing to them reside on the thread stack.'
        },
        {
          text: 'What is the "Weak Generational Hypothesis" in Java Garbage Collection?',
          options: [
            'The empirical observation that the vast majority of allocated objects have extremely short lifespans and die young',
            'That Java code runs slower on older CPUs',
            'That objects cannot be larger than 64 megabytes',
            'That threads can only run for 5 minutes'
          ],
          correctIndex: 0,
          explanation: 'Because most objects die young, GC algorithms concentrate frequent minor collections in Young Gen to optimize throughput.'
        },
        {
          text: 'What replaced the legacy PermGen (Permanent Generation) in Java 8?',
          options: [
            'Metaspace, allocated out of native OS memory rather than contiguous heap space',
            'Virtual Memory Swap',
            'Direct RAM caching',
            'The Java Stack'
          ],
          correctIndex: 0,
          explanation: 'Metaspace dynamically grows in native memory, eliminating the common `java.lang.OutOfMemoryError: PermGen space` exceptions of Java 7.'
        }
      ]
    },
    projectIdea: 'Analyze JVM heap dumps using Eclipse Memory Analyzer (MAT) to pinpoint memory leaks and optimize G1GC pause times.'
  },
  {
    id: 'java-2',
    subject: 'java',
    title: 'Enterprise Concurrency & Virtual Threads (Project Loom)',
    difficulty: 'Intermediate',
    prerequisites: ['java-1'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Contrast OS Platform Threads (1:1 kernel mapping) with lightweight Virtual Threads (M:N carrier mapping)',
      'Manage thread synchronization using ReentrantLock, Condition variables, and ConcurrentHashMap',
      'Avoid thread starvation and thread pinning in synchronized blocks'
    ],
    summary: `Historically, Java threads were 1:1 wrappers around operating system kernel threads. Because an OS thread consumes ~1MB of stack memory and incurs expensive kernel context-switching, a typical server can only support a few thousand concurrent threads before resource exhaustion.

Java 21 introduces Virtual Threads (Project Loom), revolutionizing high-throughput concurrent servers:
- Virtual threads are managed by the JVM runtime rather than the OS kernel.
- A virtual thread has an initial footprint of only a few hundred bytes.
- Millions of virtual threads can be spawned concurrently.
- When a virtual thread performs a blocking I/O operation (socket read, JDBC query), the JVM unmounts it from its underlying OS Carrier Thread, allowing other virtual threads to execute without blocking the CPU.`,
    misconceptions: [
      'Misconception: Virtual threads make individual CPU-bound calculations faster. Fact: Virtual threads improve system throughput and concurrency for I/O-bound tasks; they do not accelerate raw CPU-bound mathematical computations.',
      'Misconception: Virtual threads should be pooled like thread pools. Fact: Virtual threads are lightweight and disposable; applications should spawn a new virtual thread per task rather than pooling them.'
    ],
    references: [
      VERIFIED_SOURCES.JAVA_JVM_SPEC
    ],
    examples: [
      {
        language: 'java',
        code: `import java.util.concurrent.Executors;

// Spawning 10,000 concurrent Virtual Threads effortlessly
public class LoomServer {
    public static void main(String[] args) {
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 10000; i++) {
                final int taskId = i;
                executor.submit(() -> {
                    Thread.sleep(1000); // Non-blocking unmount
                    return "Task " + taskId + " complete";
                });
            }
        } // Auto-closes and waits for all tasks to complete
    }
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Virtual Thread Per Task Executor',
      instruction: 'Instantiate an ExecutorService that spawns a new Virtual Thread for each submitted task.',
      codeTop: `try (var executor = `,
      tokenPlaceholder: `Executors.newVirtualThreadPerTaskExecutor()`,
      codeBottom: `) {\n  executor.submit(runnableTask);\n}`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What happens to a Java 21 Virtual Thread when it executes a blocking I/O operation (e.g. database query)?',
          options: [
            'The JVM unmounts the virtual thread from the carrier OS thread, allowing the carrier thread to execute other virtual tasks',
            'The operating system kernel crashes with a deadlock',
            'The entire server freezes until the query finishes',
            'The thread is deleted and throws a ThreadKilledException'
          ],
          correctIndex: 0,
          explanation: 'Virtual threads yield their underlying carrier thread during blocking calls, maintaining high CPU efficiency.'
        },
        {
          text: 'Why is it considered an anti-pattern to pool Virtual Threads using standard thread pools?',
          options: [
            'Virtual threads are virtually free to create and destroy; pooling them adds synchronization overhead and negates their design',
            'Java forbids pooling virtual threads with a compiler error',
            'Virtual threads cannot be reused',
            'Pools require paid licenses'
          ],
          correctIndex: 0,
          explanation: 'Virtual threads are designed to be ephemeral: spawn one per task, run the task, and allow it to be garbage collected.'
        },
        {
          text: 'What causes "Thread Pinning" in Java Virtual Threads?',
          options: [
            'Executing blocking operations inside a `synchronized` block or calling native C methods via JNI, preventing the thread from unmounting',
            'Running out of disk space',
            'Using `final` variables',
            'Setting the thread priority to 10'
          ],
          correctIndex: 0,
          explanation: 'When inside a synchronized block or native code, the virtual thread is pinned to its carrier thread and cannot unmount during blocking I/O.'
        }
      ]
    },
    projectIdea: 'Build a high-concurrency HTTP scraper benchmarking 50,000 parallel virtual threads against traditional cached thread pools.'
  },
  {
    id: 'java-3',
    subject: 'java',
    title: 'Spring Framework Core & Inversion of Control (IoC)',
    difficulty: 'Intermediate',
    prerequisites: ['java-1'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Master Inversion of Control (IoC) and Dependency Injection (Constructor vs Field Injection)',
      'Explain Spring Bean Scopes: Singleton, Prototype, Request, and Session',
      'Apply Aspect-Oriented Programming (AOP) for cross-cutting transaction management and telemetry'
    ],
    summary: `The Spring Framework is the de facto standard for enterprise Java development. At its core is the Inversion of Control (IoC) container, which manages the instantiation, configuration, and assembly of application objects known as Spring Beans.

Dependency Injection (DI) decouples classes from their concrete dependencies:
- Constructor Injection (Industry Best Practice): Promotes immutability, facilitates unit testing without mocking frameworks, and guarantees that objects cannot be created in an uninitialized state.
- Field Injection (@Autowired on fields): Discouraged because it conceals dependencies and complicates unit testing.

Aspect-Oriented Programming (AOP) encapsulates cross-cutting concerns (logging, security checks, and @Transactional boundaries) by proxying target beans dynamically at runtime.`,
    misconceptions: [
      'Misconception: A Spring Singleton Bean is the same as the GoF Singleton Design Pattern. Fact: A GoF Singleton enforces one instance per JVM ClassLoader; a Spring Singleton enforces one instance per Spring ApplicationContext container.',
      'Misconception: Calling a @Transactional method from another method within the same class starts a new transaction. Fact: Intra-class method calls bypass the Spring AOP dynamic proxy, silently ignoring the @Transactional annotation.'
    ],
    references: [
      VERIFIED_SOURCES.SPRING_FRAMEWORK_DOCS
    ],
    examples: [
      {
        language: 'java',
        code: `@Service
public class OrderService {
    private final PaymentGateway paymentGateway;
    private final NotificationClient notificationClient;

    // Constructor Injection: Explicit, immutable, test-friendly
    public OrderService(PaymentGateway paymentGateway, NotificationClient notificationClient) {
        this.paymentGateway = paymentGateway;
        this.notificationClient = notificationClient;
    }

    @Transactional
    public OrderResponse processOrder(OrderRequest request) {
        paymentGateway.charge(request.amount());
        notificationClient.sendReceipt(request.customerEmail());
        return new OrderResponse("CONFIRMED");
    }
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Spring Constructor Dependency Injection',
      instruction: 'Define the explicit final dependency and constructor parameters for an authentication service.',
      codeTop: `@Service\npublic class AuthService {\n  private final UserRepository userRepository;\n  public AuthService(`,
      tokenPlaceholder: `UserRepository userRepository`,
      codeBottom: `) {\n    this.userRepository = userRepository;\n  }\n}`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Why does the Spring team recommend Constructor Injection over Field Injection (@Autowired on fields)?',
          options: [
            'It enables immutable fields (final), ensures all required dependencies are provided at creation, and eases testing without Spring runners',
            'Field injection is deprecated and removed in Java 21',
            'Constructor injection uses less CPU memory',
            'Field injection only works on Windows'
          ],
          correctIndex: 0,
          explanation: 'Constructor injection ensures components cannot be instantiated in a broken or half-initialized state and simplifies unit tests.'
        },
        {
          text: 'What is the default scope of a Spring Bean in the ApplicationContext?',
          options: [
            'Singleton (exactly one shared instance created per Spring container)',
            'Prototype (new instance created every time it is injected)',
            'Session (one instance per HTTP session)',
            'Request (one instance per HTTP request)'
          ],
          correctIndex: 0,
          explanation: 'Spring beans default to Singleton scope, ensuring memory efficiency and shared stateless service instances.'
        },
        {
          text: 'Why does calling a `@Transactional` method from another method in the same class fail to execute the transaction advice?',
          options: [
            'Direct self-invocation (`this.method()`) bypasses the Spring dynamic AOP proxy wrapper where transaction management is intercepted',
            'PostgreSQL does not support transactions in Java',
            '`@Transactional` only works on public static void main',
            'Spring crashes if more than one method exists in a class'
          ],
          correctIndex: 0,
          explanation: 'Spring AOP wraps beans in proxies; direct calls within the same class call the raw object directly, bypassing the proxy interceptor.'
        }
      ]
    },
    projectIdea: 'Build an enterprise banking transaction engine using Spring Boot, custom AOP auditing aspects, and pessimistic database locking.'
  },
  {
    id: 'java-4',
    subject: 'java',
    title: 'Data Persistence with Hibernate & JPA (Relations, Caching & N+1)',
    difficulty: 'Advanced',
    prerequisites: ['java-3', 'fs-7'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Master the JPA Entity Lifecycle: Transient, Managed (Persistent), Detached, and Removed',
      'Diagnose and eliminate the N+1 select problem using JOIN FETCH and EntityGraphs',
      'Configure Hibernate First-Level (Session) and Second-Level (Distributed Hazelcast/Redis) Caches'
    ],
    summary: `The Java Persistence API (JPA) is the standard specification for Object-Relational Mapping (ORM) in Java, with Hibernate serving as its flagship implementation.

The JPA EntityManager governs entity lifecycles through the Persistence Context:
- Transient: Fresh object instantiated in memory, not yet associated with a database row.
- Managed: Associated with the active session; any mutation triggers automatic Dirty Checking on commit without needing explicit 'update()' calls.
- Detached: Session closed; entity disconnected from automatic persistence tracking.
- Removed: Scheduled for deletion from the database.

Performance in Hibernate requires active mitigation of the N+1 query dilemma: fetching a list of 100 Orders triggers 1 query for orders and 100 subsequent queries for Customer records. Solution: apply 'JOIN FETCH' in JPQL or declare @EntityGraph.`,
    misconceptions: [
      'Misconception: FetchType.EAGER is safer because it loads all related data upfront. Fact: FetchType.EAGER is a severe anti-pattern in enterprise JPA; it silently triggers massive cascades of unintended queries. FetchType.LAZY must be the default.',
      'Misconception: Calling repository.save() is required after modifying a managed entity. Fact: In a managed `@Transactional` context, Hibernate Dirty Checking automatically flushes modified fields to the database on commit.'
    ],
    references: [
      VERIFIED_SOURCES.SPRING_FRAMEWORK_DOCS,
      VERIFIED_SOURCES.POSTGRES_INDEXING
    ],
    examples: [
      {
        language: 'java',
        code: `public interface OrderRepository extends JpaRepository<Order, UUID> {
    // Eliminating N+1 query problem using JOIN FETCH
    @Query("SELECT o FROM Order o JOIN FETCH o.items JOIN FETCH o.customer WHERE o.status = :status")
    List<Order> findAllWithItemsAndCustomer(@Param("status") OrderStatus status);
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'JPQL JOIN FETCH Query',
      instruction: 'Write the JPQL JOIN FETCH clause to load the customer relation eagerly without N+1 queries.',
      codeTop: `@Query("SELECT o FROM Order o `,
      tokenPlaceholder: `JOIN FETCH o.customer`,
      codeBottom: ` WHERE o.status = 'PENDING'")`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is Hibernate "Dirty Checking"?',
          options: [
            'The automatic process where Hibernate compares a managed entity current state against its snapshot at session flush time, issuing SQL UPDATEs for modified fields',
            'A linter checking code formatting',
            'A security scan for SQL injection',
            'Checking if the database is running out of memory'
          ],
          correctIndex: 0,
          explanation: 'Dirty checking tracks changes to managed entities automatically, eliminating manual SQL UPDATE calls.'
        },
        {
          text: 'Why should `@OneToMany` and `@ManyToMany` relationships in JPA almost always be configured with `FetchType.LAZY`?',
          options: [
            'Eager fetching triggers massive unintended table joins and cascading queries across relational graphs, causing catastrophic memory spikes',
            'Lazy fetching is required by PostgreSQL',
            'Eager fetching prevents database writes',
            'Hibernate does not support Eager fetching'
          ],
          correctIndex: 0,
          explanation: 'LAZY fetching delays loading until the relation is explicitly accessed, preventing explosive query cascades.'
        },
        {
          text: 'How does JPQL `JOIN FETCH` solve the N+1 select problem?',
          options: [
            'It forces Hibernate to execute a single SQL query with an INNER/LEFT JOIN, populating parent and child entities in one round-trip',
            'It caches all queries in browser cookies',
            'It converts the database to MongoDB',
            'It runs queries in parallel background threads'
          ],
          correctIndex: 0,
          explanation: '`JOIN FETCH` instructs the ORM to fetch the associated collection in the exact same SQL select query.'
        }
      ]
    },
    projectIdea: 'Build an e-commerce inventory system with JPA, achieving zero N+1 queries and benchmarking second-level caching with Redis.'
  }
]

