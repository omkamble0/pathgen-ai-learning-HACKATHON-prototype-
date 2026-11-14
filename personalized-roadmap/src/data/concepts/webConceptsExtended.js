// src/data/concepts/webConceptsExtended.js
// Advanced Full Stack Engineering Concepts (fs-11 to fs-20)

import { VERIFIED_SOURCES } from '../sources.js'

export const extendedWebConcepts = [
  {
    id: 'fs-11',
    subject: 'fs',
    title: 'Modern ORMs & Database Migration Engines',
    difficulty: 'Intermediate',
    prerequisites: ['fs-7', 'fs-8'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Model relational entity constraints and polymorphic associations using declarative schemas',
      'Diagnose and resolve the infamous N+1 query problem with eager loading and batching',
      'Execute atomic database migrations without schema drift or table-locking downtime'
    ],
    summary: `Modern Object-Relational Mappers (ORMs) like Prisma, Drizzle, and TypeORM provide type-safe database access by synchronizing TypeScript types with SQL schemas.

However, naive ORM usage introduces severe performance bottlenecks, notably the N+1 query problem: querying 100 posts, then running 100 individual queries to fetch author records. Resolving N+1 requires relational joins or eager-loading batch queries (e.g., using Prisma 'include' or DataLoader).

Production database migrations require forward-only schema transitions, idempotent run commands, and non-blocking index additions to prevent locking high-traffic production tables.`,
    misconceptions: [
      'Misconception: ORMs eliminate the need to understand SQL. Fact: Inefficient ORM queries produce catastrophic table scans; developers must inspect generated raw SQL queries.',
      'Misconception: Migrations should run automatically on application container boot. Fact: Running migrations across multiple concurrent server replicas causes race conditions and deadlock.'
    ],
    references: [
      VERIFIED_SOURCES.PRISMA_DOCS,
      VERIFIED_SOURCES.POSTGRES_INDEXING
    ],
    examples: [
      {
        language: 'typescript',
        code: `// Correctly preventing N+1 with eager loading in Prisma
const usersWithPosts = await prisma.user.findMany({
  where: { isActive: true },
  include: {
    posts: {
      where: { published: true },
      take: 5
    }
  }
});`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Prisma Batch Query Optimizer',
      instruction: 'Eliminate N+1 queries by eager-loading related author profiles in a single query.',
      codeTop: `const articles = await prisma.article.findMany({
  where: { published: true },
  `,
      tokenPlaceholder: `include: { author: true }`,
      codeBottom: `});`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What causes the N+1 query problem in database access layers?',
          options: [
            'Fetching a parent collection in 1 query, then issuing an additional individual query for each of the N child records',
            'Running N database migrations simultaneously',
            'Exceeding the maximum connection pool limit by 1',
            'Missing a primary key on the relational table'
          ],
          correctIndex: 0,
          explanation: 'The N+1 problem occurs when fetching a parent list with 1 query and executing N separate child queries in a loop.'
        },
        {
          text: 'How should high-traffic schema migrations add a new index in PostgreSQL without blocking table writes?',
          options: [
            'Using the `CREATE INDEX CONCURRENTLY` statement',
            'Dropping the table and recreating it',
            'Stopping the database service completely',
            'Indexes never lock tables in PostgreSQL'
          ],
          correctIndex: 0,
          explanation: 'CREATE INDEX CONCURRENTLY creates the index in the background without acquiring an exclusive write lock.'
        },
        {
          text: 'What is the primary architectural purpose of a database migration engine?',
          options: [
            'Track, version, and apply schema changes deterministically across all environments',
            'Compress database disk space automatically',
            'Encrypt data at rest in PostgreSQL',
            'Cache queries in Redis'
          ],
          correctIndex: 0,
          explanation: 'Migration engines ensure schema state is tracked in version control and applied deterministically across dev, staging, and production.'
        }
      ]
    },
    projectIdea: 'Build a multi-tenant blog engine using Prisma and PostgreSQL with zero N+1 queries and automated migration verification.'
  },
  {
    id: 'fs-12',
    subject: 'fs',
    title: 'Automated Testing, Test Isolation & TDD',
    difficulty: 'Intermediate',
    prerequisites: ['fs-5'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Structure clean test suites following the Arrange-Act-Assert (AAA) pattern',
      'Isolate unit tests using Vitest spies, stubs, and function mocking (vi.fn())',
      'Author resilient End-to-End browser tests with Playwright utilizing user-centric locators'
    ],
    summary: `Automated testing guarantees that code modifications do not introduce silent regressions in production. The Testing Pyramid balances three tiers:
1. Unit Tests (fast, isolated tests verifying single functions or pure calculations).
2. Integration Tests (testing interactions between modules, API controllers, and database layers).
3. End-to-End (E2E) Tests (running headless browser engines like Playwright to simulate real user navigation, clicks, and auth flows).
Clean tests adhere to the Arrange-Act-Assert pattern, testing behaviors and accessibility roles rather than fragile internal implementation details.`,
    misconceptions: [
      'Misconception: 100% code coverage guarantees zero bugs. Fact: 100% line coverage can still miss boundary edge cases, network timeout handling, and race conditions.',
      'Misconception: Tests should query DOM elements by CSS classes (e.g. .btn-primary). Fact: CSS classes change frequently; tests should query by accessible roles (getByRole("button", { name: "Submit" })) to reflect user experience.'
    ],
    references: [
      VERIFIED_SOURCES.VITEST_DOCS
    ],
    examples: [
      {
        language: 'typescript',
        code: `import { describe, it, expect, vi } from 'vitest';
import { processCheckout } from './checkout';

describe('Checkout Workflow', () => {
  it('charges the card and sends confirmation email', async () => {
    // Arrange
    const mockPayment = vi.fn().mockResolvedValue({ success: true, txnId: 'TX-10' });
    const mockEmail = vi.fn().mockResolvedValue(true);

    // Act
    const result = await processCheckout({ amount: 50 }, { mockPayment, mockEmail });

    // Assert
    expect(result.status).toBe('completed');
    expect(mockPayment).toHaveBeenCalledTimes(1);
    expect(mockEmail).toHaveBeenCalledWith(expect.stringContaining('TX-10'));
  });
});`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Vitest Mock Spy Declaration',
      instruction: 'Create a mocked spy function in Vitest that returns a resolved promise.',
      codeTop: `import { vi, expect } from 'vitest';\nconst sendNotification = `,
      tokenPlaceholder: `vi.fn().mockResolvedValue({ sent: true })`,
      codeBottom: `;\nawait sendNotification('Welcome');\nexpect(sendNotification).toHaveBeenCalledTimes(1);`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What are the three steps in the Arrange-Act-Assert (AAA) testing pattern?',
          options: [
            'Set up test data/mocks -> Execute the target code -> Verify the output assertions',
            'Authenticate -> Authorize -> Audit',
            'Allocate memory -> Compile -> Abort',
            'Assert -> Action -> Arrange'
          ],
          correctIndex: 0,
          explanation: 'AAA specifies arranging inputs and mocks, acting by invoking the unit, and asserting the expected state or return value.'
        },
        {
          text: 'Why are tests that query elements by ARIA roles preferred over tests querying by CSS classes?',
          options: [
            'ARIA queries reflect how assistive tech and real users perceive the UI and are resilient to styling refactors',
            'ARIA queries execute 10x faster in Vitest',
            'CSS classes are not accessible in browser DOMs',
            'Playwright does not support CSS selectors'
          ],
          correctIndex: 0,
          explanation: 'Role-based queries verify accessibility and maintain stability even when styling classes or CSS frameworks are replaced.'
        },
        {
          text: 'In test doubles terminology, what is a "Spy"?',
          options: [
            'A mock function that records details about how it was called (arguments, count, return values) for later assertion',
            'A malicious process that monitors keystrokes in CI/CD',
            'A dummy database with production credentials',
            'A network proxy that delays HTTP packets'
          ],
          correctIndex: 0,
          explanation: 'A spy wraps a function to record invocation telemetry (call count, arguments) without breaking execution.'
        }
      ]
    },
    projectIdea: 'Create a full test harness for an e-commerce checkout flow containing 10 Vitest unit tests and 3 Playwright E2E smoke tests.'
  },
  {
    id: 'fs-13',
    subject: 'fs',
    title: 'Continuous Integration & Delivery (CI/CD)',
    difficulty: 'Intermediate',
    prerequisites: ['fs-10', 'fs-12'],
    estimatedTimeMinutes: 35,
    objectives: [
      'Construct automated GitHub Actions workflows with matrices and caching',
      'Enforce branch protection rules with status checks, linting, and type verification',
      'Implement artifact build signing and safe credential injection via repository secrets'
    ],
    summary: `Continuous Integration (CI) is the practice of automatically integrating code changes from multiple contributors into a single software project. Automated triggers run linters, type checks, and automated test suites on every pull request.

Continuous Delivery (CD) automates the release process so validated artifacts can be deployed to production with a single approval or automated trigger. Modern pipelines leverage GitHub Actions, caching package dependencies (npm/pnpm/pip) to achieve sub-minute build times and enforcing cryptographic secrets isolation.`,
    misconceptions: [
      'Misconception: CI/CD is only necessary for large engineering teams. Fact: Even solo developers benefit from CI to catch broken types, failing tests, and formatting errors before pushing.',
      'Misconception: Secrets should be stored in environment files committed to git. Fact: Hardcoded secrets in git history lead to credential leaks; CI secrets must be stored in encrypted secret vaults.'
    ],
    references: [
      VERIFIED_SOURCES.GITHUB_ACTIONS_DOCS
    ],
    examples: [
      {
        language: 'yaml',
        code: `name: Production CI Pipeline
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npm run test:ci`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'GitHub Actions Cache Configuration',
      instruction: 'Configure the setup-node action to enable automated npm package caching.',
      codeTop: `- uses: actions/setup-node@v4\n  with:\n    node-version: 20\n    `,
      tokenPlaceholder: `cache: 'npm'`,
      codeBottom: `\n- run: npm ci`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is the primary difference between `npm install` and `npm ci` in CI pipelines?',
          options: [
            '`npm ci` installs strictly from package-lock.json and deletes existing node_modules, ensuring deterministic builds',
            '`npm ci` compiles TypeScript to C++',
            '`npm ci` ignores package-lock.json completely',
            '`npm ci` allows installing unpinned dependencies'
          ],
          correctIndex: 0,
          explanation: '`npm ci` bypasses package.json resolution and installs exact dependency trees from the lockfile for repeatable CI runs.'
        },
        {
          text: 'What security mechanism protects production deployments in GitHub Actions from unauthorized pull requests?',
          options: [
            'Environment protection rules requiring approval and preventing secret access from unreviewed fork PRs',
            'Disabling git commit history',
            'Encrypting the repository with AES-128',
            'Renaming the master branch to main'
          ],
          correctIndex: 0,
          explanation: 'GitHub Environments allow setting required reviewers and prevent secret exposure on pull requests from forks.'
        },
        {
          text: 'Why is dependency caching critical in modern CI pipelines?',
          options: [
            'It prevents redownloading identical package archives on every commit, reducing pipeline runtime from minutes to seconds',
            'It bypasses unit tests',
            'It compresses the production database',
            'It automatically creates git tags'
          ],
          correctIndex: 0,
          explanation: 'Dependency caching stores downloaded package tarballs indexed by lockfile hash, speeding up subsequent workflow runs.'
        }
      ]
    },
    projectIdea: 'Architect a 3-stage GitHub Actions workflow that executes linting, unit tests, Docker build, and deploys to a staging environment.'
  },
  {
    id: 'fs-14',
    subject: 'fs',
    title: 'In-Memory Caching & Session Stores (Redis)',
    difficulty: 'Advanced',
    prerequisites: ['fs-7', 'fs-8'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Implement Cache-Aside, Write-Through, and Write-Back caching strategies',
      'Manage Time-To-Live (TTL), key expiration, and LRU eviction policies',
      'Prevent Cache Penetration, Cache Breakdown, and Cache Stampede in high-throughput APIs'
    ],
    summary: `Redis is an in-memory key-value data store offering sub-millisecond read/write latency. In web architecture, Redis functions as an application cache, distributed session store, and pub/sub message broker.

The dominant caching pattern is Cache-Aside:
1. Application queries Redis for a key.
2. If cache HIT, return data immediately.
3. If cache MISS, query PostgreSQL, populate Redis with a TTL, and return data.

Production caching requires safeguards against Cache Stampede (thousands of requests hitting the database simultaneously when a hot key expires) by using distributed mutex locks or probabilistic early expiration.`,
    misconceptions: [
      'Misconception: Redis can replace a relational database entirely. Fact: Redis is in-memory; while it supports snapshot persistence (RDB/AOF), it is optimized for transient data, not primary ACID durability.',
      'Misconception: Caching keys forever improves performance. Fact: Unbounded caches consume all memory and cause OOM crashes; all cached items must specify a TTL or eviction policy.'
    ],
    references: [
      VERIFIED_SOURCES.REDIS_CACHE_DOCS
    ],
    examples: [
      {
        language: 'typescript',
        code: `// Cache-Aside implementation with Redis and TTL
async function getUserProfile(userId: string) {
  const cacheKey = \`user:\${userId}\`;
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const user = await db.user.findUnique({ where: { id: userId } });
  if (user) {
    // Cache for 15 minutes (900 seconds)
    await redis.set(cacheKey, JSON.stringify(user), 'EX', 900);
  }
  return user;
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Redis Cache-Aside with Expiration',
      instruction: 'Set a Redis key with an expiration time of 300 seconds (5 minutes).',
      codeTop: `await redis.`,
      tokenPlaceholder: `set(cacheKey, JSON.stringify(data), 'EX', 300)`,
      codeBottom: `;`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is a "Cache Stampede" (or Thundering Herd problem)?',
          options: [
            'When a heavily requested cached key expires, causing massive concurrent requests to hit the database simultaneously',
            'When Redis runs out of memory and crashes the operating system',
            'When multiple Redis instances fail to synchronize',
            'When a hacker floods the network with TCP SYN packets'
          ],
          correctIndex: 0,
          explanation: 'When a popular key expires, all incoming parallel requests experience a cache miss and overwhelm the primary database.'
        },
        {
          text: 'What does an LRU (Least Recently Used) eviction policy do when Redis memory limit is reached?',
          options: [
            'Evicts keys that have not been read or accessed for the longest time',
            'Deletes the largest keys in bytes first',
            'Shuts down all write operations',
            'Deletes random keys'
          ],
          correctIndex: 0,
          explanation: 'LRU tracks access order and evicts the keys that were accessed least recently to free space for new entries.'
        },
        {
          text: 'Which Redis data structure is ideal for tracking real-time user leaderboards by numeric score?',
          options: [
            'Sorted Sets (ZSET)',
            'Strings',
            'Lists',
            'Bitmaps'
          ],
          correctIndex: 0,
          explanation: 'Sorted Sets associate each member with a floating-point score and maintain logarithmic lookup and ranking order.'
        }
      ]
    },
    projectIdea: 'Implement a distributed session store and rate-limited API gateway using Redis and Express with sub-5ms response times.'
  },
  {
    id: 'fs-15',
    subject: 'fs',
    title: 'System Scalability, Rate Limiting & Backpressure',
    difficulty: 'Advanced',
    prerequisites: ['fs-8', 'fs-14'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Deconstruct rate limiting algorithms: Token Bucket, Leaky Bucket, and Fixed/Sliding Window Counter',
      'Apply HTTP 429 Too Many Requests status codes with Retry-After headers',
      'Implement circuit breakers to prevent cascading downstream microservice failures'
    ],
    summary: `System Scalability addresses how systems gracefully manage 10x-100x traffic surges. Rate Limiting protects backend services against denial-of-service, abusive scraping, and resource starvation.

The Token Bucket algorithm is the gold standard for API rate limiting:
- A bucket holds a maximum capacity of tokens.
- Tokens refill at a constant rate per second.
- Each incoming request consumes 1 token; if no tokens remain, the server immediately returns HTTP 429 Too Many Requests.
- This allows controlled bursts while maintaining a strict long-term rate limit.

Circuit Breakers (e.g. Netflix Hystrix pattern) monitor downstream RPC error rates. If failures exceed a threshold (e.g. 50%), the breaker trips OPEN, immediately rejecting traffic without exhausting worker threads.`,
    misconceptions: [
      'Misconception: Rate limiting is only for cybersecurity defense. Fact: Rate limiting is primarily a capacity management tool to guarantee fair resource allocation among legitimate tenants.',
      'Misconception: Fixed Window Counters are sufficient for enterprise APIs. Fact: Fixed windows suffer from boundary spikes where twice the permitted rate can hit within a narrow window crossing the reset mark.'
    ],
    references: [
      VERIFIED_SOURCES.RFC_9110_HTTP_SEMANTICS,
      VERIFIED_SOURCES.REDIS_CACHE_DOCS
    ],
    examples: [
      {
        language: 'typescript',
        code: `// Express Rate Limiting Middleware with Redis Sliding Window
export async function rateLimiter(req, res, next) {
  const ip = req.ip;
  const currentWindow = Math.floor(Date.now() / 60000);
  const key = \`rate:\${ip}:\${currentWindow}\`;

  const requests = await redis.incr(key);
  if (requests === 1) await redis.expire(key, 60);

  if (requests > 100) {
    res.setHeader('Retry-After', '60');
    return res.status(429).json({ error: 'Too Many Requests' });
  }
  next();
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'HTTP 429 Rate Limit Response',
      instruction: 'Return an HTTP 429 Too Many Requests status code with a 30-second Retry-After header.',
      codeTop: `res.setHeader('Retry-After', '30');\nreturn res.`,
      tokenPlaceholder: `status(429).json({ error: 'Rate limit exceeded' })`,
      codeBottom: `;`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'How does the Token Bucket algorithm differ from the Leaky Bucket algorithm?',
          options: [
            'Token Bucket allows traffic bursts up to bucket capacity; Leaky Bucket forces a perfectly constant, smooth output rate',
            'Token Bucket uses MySQL; Leaky Bucket uses Redis',
            'Token Bucket only applies to GET requests',
            'Leaky Bucket does not drop packets'
          ],
          correctIndex: 0,
          explanation: 'Token Bucket allows bursts if tokens have accumulated, whereas Leaky Bucket strictly smooths out output bursts.'
        },
        {
          text: 'What are the three states of a Circuit Breaker in distributed systems?',
          options: [
            'Closed (normal), Open (failing/fast-reject), Half-Open (trial traffic testing recovery)',
            'Read, Write, Execute',
            'Pending, Active, Terminated',
            'Master, Slave, Arbiter'
          ],
          correctIndex: 0,
          explanation: 'A circuit breaker is Closed under normal operation, trips Open when errors surge, and enters Half-Open to probe health before full recovery.'
        },
        {
          text: 'Which standard HTTP response header informs the client how long to wait before retrying after a 429?',
          options: [
            'Retry-After',
            'X-Wait-Time',
            'Keep-Alive',
            'Cache-Control'
          ],
          correctIndex: 0,
          explanation: 'The standard `Retry-After` header indicates how many seconds (or a date) the client should pause before retrying.'
        }
      ]
    },
    projectIdea: 'Engineer a distributed rate-limiting proxy with Redis implementing sliding window counters and automatic circuit breaking.'
  },
  {
    id: 'fs-16',
    subject: 'fs',
    title: 'WebSockets & Real-Time Event Architecture',
    difficulty: 'Advanced',
    prerequisites: ['fs-1', 'fs-4'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Explain the WebSocket handshake upgrade from HTTP/1.1 to RFC 6455 full-duplex TCP',
      'Handle bidirectional binary and UTF-8 frames with minimal framing overhead',
      'Architect horizontally scalable WebSocket clusters using Redis Pub/Sub backplanes'
    ],
    summary: `HTTP is inherently half-duplex and request-driven: the client must initiate every interaction. For collaborative document editing, chat, and financial order books, polling introduces excessive network latency and header overhead.

WebSockets (RFC 6455) provide persistent, bidirectional, full-duplex TCP communication over a single connection. The connection begins as a standard HTTP/1.1 request with 'Upgrade: websocket' headers, then switches protocols via status '101 Switching Protocols'. Once established, messages flow in lightweight framing (2 to 10 bytes overhead per message).

Because WebSockets are stateful, scaling across multiple server instances requires an external message backplane (such as Redis Pub/Sub) to broadcast messages across nodes.`,
    misconceptions: [
      'Misconception: WebSockets automatically reconnect when the network drops. Fact: The WebSocket API provides no auto-reconnection; client applications must implement exponential backoff reconnection logic.',
      'Misconception: Load balancers can round-robin WebSocket messages. Fact: Load balancers balance TCP connections, not individual messages within the socket; sticky sessions or backplanes are required.'
    ],
    references: [
      VERIFIED_SOURCES.WEBSOCKET_RFC,
      VERIFIED_SOURCES.MDN_HTTP_OVERVIEW
    ],
    examples: [
      {
        language: 'typescript',
        code: `import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ event: 'connected', timestamp: Date.now() }));

  ws.on('message', (data) => {
    // Broadcast received message to all connected clients
    wss.clients.forEach((client) => {
      if (client.readyState === client.OPEN) {
        client.send(data);
      }
    });
  });
});`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'HTTP Protocol Upgrade Header',
      instruction: 'Set the HTTP response headers to upgrade the connection to WebSocket.',
      codeTop: `res.writeHead(101, {\n  `,
      tokenPlaceholder: `'Upgrade': 'websocket', 'Connection': 'Upgrade'`,
      codeBottom: `\n});`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What HTTP status code is returned by a server accepting a WebSocket connection upgrade?',
          options: [
            '101 Switching Protocols',
            '200 OK',
            '204 No Content',
            '301 Moved Permanently'
          ],
          correctIndex: 0,
          explanation: 'Status code 101 informs the client that the server is switching protocols according to the Upgrade header.'
        },
        {
          text: 'Why does scaling WebSockets across multiple backend servers require a Pub/Sub message broker?',
          options: [
            'Users connected to server A cannot directly receive messages broadcast by users connected to server B without a shared message bus',
            'WebSockets only run on single-core CPUs',
            'Browsers forbid WebSockets if more than one server exists',
            'PostgreSQL does not support real-time data'
          ],
          correctIndex: 0,
          explanation: 'Since sockets are stateful TCP connections tied to individual servers, a broker (like Redis Pub/Sub) distributes messages across cluster nodes.'
        },
        {
          text: 'How much overhead does a typical WebSocket frame header add compared to an HTTP/1.1 request?',
          options: [
            '2 to 10 bytes vs 500 to 1000+ bytes in HTTP headers',
            'WebSockets have larger headers than HTTP',
            'Exactly 64 kilobytes',
            'Zero bytes'
          ],
          correctIndex: 0,
          explanation: 'WebSocket frames add only 2-10 bytes of framing overhead, eliminating redundant HTTP headers per packet.'
        }
      ]
    },
    projectIdea: 'Build a collaborative real-time whiteboard engine using WebSockets and Redis Pub/Sub supporting 1,000 concurrent cursors.'
  },
  {
    id: 'fs-17',
    subject: 'fs',
    title: 'API Gateways & Reverse Proxies (Nginx / Envoy)',
    difficulty: 'Advanced',
    prerequisites: ['fs-1', 'fs-8'],
    estimatedTimeMinutes: 35,
    objectives: [
      'Differentiate between Forward Proxies and Reverse Proxies',
      'Configure TLS Termination, SSL Offloading, and HTTP/2 multiplexing',
      'Implement path-based microservice routing and upstream health checking'
    ],
    summary: `An API Gateway and Reverse Proxy sits in front of backend microservices, serving as the single entry point for all external client traffic.

Core responsibilities include:
1. TLS/SSL Termination: Decrypting HTTPS traffic at the edge so internal services can communicate over high-speed unencrypted VPC networks.
2. Routing & Path Rewriting: Directing '/api/v1/users' to the User service and '/api/v1/billing' to the Payments service.
3. Load Balancing: Distributing requests using algorithms like Round Robin, Least Connections, or IP Hash.
4. Security & DDoS Protection: Filtering malformed requests, stripping internal headers, and rate limiting abusive IPs before reaching application servers.`,
    misconceptions: [
      'Misconception: A forward proxy and a reverse proxy are the same thing. Fact: A forward proxy acts on behalf of clients (e.g. corporate proxy to access the internet); a reverse proxy acts on behalf of servers (shielding backends from clients).',
      'Misconception: API Gateways eliminate the need for microservice authorization. Fact: Gateways verify tokens at the edge, but internal services must still validate domain-specific authorization.'
    ],
    references: [
      VERIFIED_SOURCES.RFC_9110_HTTP_SEMANTICS
    ],
    examples: [
      {
        language: 'nginx',
        code: `upstream auth_service {
  server 10.0.1.10:4000 max_fails=3 fail_timeout=10s;
  server 10.0.1.11:4000 max_fails=3 fail_timeout=10s;
}

server {
  listen 443 ssl http2;
  server_name api.enterprise.com;

  location /api/auth/ {
    proxy_pass http://auth_service/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
  }
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Nginx Reverse Proxy Pass',
      instruction: 'Forward all requests matching the location block to the upstream backend cluster.',
      codeTop: `location /api/ {\n  `,
      tokenPlaceholder: `proxy_pass http://backend_upstream;`,
      codeBottom: `\n  proxy_set_header Host $host;\n}`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is SSL/TLS Termination in reverse proxy architecture?',
          options: [
            'Decrypting SSL traffic at the proxy so upstream servers receive plain HTTP inside the secure internal network',
            'Revoking SSL certificates that are compromised',
            'Closing all HTTPS ports to save memory',
            'Encrypting database passwords'
          ],
          correctIndex: 0,
          explanation: 'SSL Termination frees backend application servers from the computational burden of TLS handshakes and cryptographic decryption.'
        },
        {
          text: 'Which load balancing algorithm is best when backend server requests vary dramatically in processing duration?',
          options: [
            'Least Connections',
            'Round Robin',
            'Random Selection',
            'Alphabetical'
          ],
          correctIndex: 0,
          explanation: 'Least Connections routes traffic to the server currently handling the fewest active requests, preventing slow requests from backing up on one node.'
        },
        {
          text: 'Why should a reverse proxy inject the `X-Forwarded-For` header into upstream requests?',
          options: [
            'To preserve the original client IP address, since the upstream server would otherwise see the proxy IP',
            'To accelerate gzip compression',
            'To authenticate user passwords',
            'To enable WebSocket connections'
          ],
          correctIndex: 0,
          explanation: 'Without `X-Forwarded-For` or `X-Real-IP`, backend servers only see the proxy IP, blinding analytics and rate limiters.'
        }
      ]
    },
    projectIdea: 'Configure an Envoy or Nginx reverse proxy routing traffic across 3 microservices with SSL termination and active health checks.'
  },
  {
    id: 'fs-18',
    subject: 'fs',
    title: 'GraphQL & Declarative Data Fetching',
    difficulty: 'Advanced',
    prerequisites: ['fs-5', 'fs-8'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Contrast GraphQL schema-first APIs with traditional REST endpoints',
      'Eliminate over-fetching and under-fetching through precise query selection sets',
      'Solve GraphQL resolver N+1 queries using Facebook DataLoader batching'
    ],
    summary: `GraphQL is an open-source query language and server-side runtime for APIs designed to give clients precise control over requested data.

Unlike REST, where endpoints return fixed JSON shapes (often causing over-fetching of unneeded fields or under-fetching requiring multiple waterfall requests), GraphQL operates over a single endpoint (typically POST /graphql). The client submits a declarative query specifying exactly the fields and nested relations desired.

Because field resolvers execute independently, naive GraphQL servers suffer from severe N+1 database queries. The standard industry solution is DataLoader: a utility that batches and caches database requests within a single execution tick.`,
    misconceptions: [
      'Misconception: GraphQL replaces SQL. Fact: GraphQL is an application API query language; SQL is a database query language. GraphQL resolvers still query databases using SQL or ORMs.',
      'Misconception: GraphQL eliminates the need for caching. Fact: Because all GraphQL queries hit a single POST endpoint with dynamic payloads, standard HTTP GET CDN caching is ineffective without specialized query persisted hashing.'
    ],
    references: [
      VERIFIED_SOURCES.GRAPHQL_SPEC
    ],
    examples: [
      {
        language: 'graphql',
        code: `# Query fetching only specified fields
query GetUserDashboard {
  user(id: "usr_42") {
    name
    email
    orders(limit: 3) {
      id
      totalAmount
      status
    }
  }
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'DataLoader Batch Resolver',
      instruction: 'Instantiate a DataLoader that batches user IDs into a single database query.',
      codeTop: `const userLoader = new DataLoader(async (userIds) => {\n  `,
      tokenPlaceholder: `return await db.users.findMany({ where: { id: { in: userIds } } });`,
      codeBottom: `\n});`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is "over-fetching" in API architecture?',
          options: [
            'Downloading more data attributes than the client UI actually requires (e.g. fetching a 50-field user object when only the name is shown)',
            'Issuing too many HTTP requests per second',
            'Downloading infected binary files',
            'Running out of memory on the client device'
          ],
          correctIndex: 0,
          explanation: 'Over-fetching wastes network bandwidth and parsing CPU by transferring unnecessary fields.'
        },
        {
          text: 'How does DataLoader eliminate N+1 queries in GraphQL resolvers?',
          options: [
            'By collecting individual ID requests within a single Node.js event loop tick and executing a single SQL WHERE id IN (...) query',
            'By storing all database tables in browser LocalStorage',
            'By compiling GraphQL directly to machine code',
            'By executing queries sequentially instead of in parallel'
          ],
          correctIndex: 0,
          explanation: 'DataLoader uses event-loop batching to coalesce multiple individual load calls into a single batch query function.'
        },
        {
          text: 'Why is HTTP caching more complex for GraphQL than for traditional REST APIs?',
          options: [
            'GraphQL queries are typically sent via POST requests with variable bodies to a single URL, bypassing standard HTTP GET URL caching',
            'GraphQL responses cannot be encoded in JSON',
            'Browsers do not support GraphQL',
            'GraphQL does not return HTTP 200 codes'
          ],
          correctIndex: 0,
          explanation: 'Standard CDNs cache by URL and HTTP method; GraphQL requests hit one POST URL with dynamic body strings.'
        }
      ]
    },
    projectIdea: 'Build a GraphQL API gateway with Apollo Server and DataLoader providing sub-20ms batch resolution for complex nested relations.'
  },
  {
    id: 'fs-19',
    subject: 'fs',
    title: 'Distributed Asynchronous Task Queues',
    difficulty: 'Advanced',
    prerequisites: ['fs-8', 'fs-14'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Offload long-running operations from synchronous HTTP request-response cycles',
      'Implement producer-consumer message queues using Redis Streams and BullMQ',
      'Design idempotent job processing with dead-letter queues and exponential retry backoff'
    ],
    summary: `In high-performance web systems, HTTP requests must respond in under 200ms. Operations such as generating PDF reports, encoding 4K video, sending transactional emails, or indexing search clusters must never block the client thread.

Asynchronous Task Queues decouple job submission from job execution:
1. Producer: The API route pushes a job payload onto a persistent queue (e.g., BullMQ on Redis or RabbitMQ/Celery) and immediately responds with HTTP 202 Accepted.
2. Queue: Manages scheduling, prioritization, and durability.
3. Consumers (Workers): Background daemon processes consume jobs from the queue, executing them at their own pace.

If a worker crashes or an external service fails, the job retries with exponential backoff. If max retries are exceeded, the job moves to a Dead-Letter Queue (DLQ) for manual inspection.`,
    misconceptions: [
      'Misconception: Running async functions in Node.js (e.g. without await) is as good as a task queue. Fact: Unawaited background tasks in the API process are lost forever if the server crashes, restarts, or deploys.',
      'Misconception: Jobs in a queue are guaranteed to execute only once. Fact: Distributed networks guarantee "at-least-once" delivery; workers must make job handlers idempotent.'
    ],
    references: [
      VERIFIED_SOURCES.REDIS_CACHE_DOCS
    ],
    examples: [
      {
        language: 'typescript',
        code: `import { Queue, Worker } from 'bullmq';

// Producer
const emailQueue = new Queue('emails', { connection: redisConfig });
await emailQueue.add('welcome-email', { email: 'user@domain.com' }, {
  attempts: 3,
  backoff: { type: 'exponential', delay: 2000 }
});

// Consumer Worker
const worker = new Worker('emails', async (job) => {
  await sendTransactionalEmail(job.data.email);
}, { connection: redisConfig });`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'BullMQ Job Retry Declaration',
      instruction: 'Enqueue a background job with 3 retry attempts and exponential backoff.',
      codeTop: `await taskQueue.add('generate-report', payload, {\n  `,
      tokenPlaceholder: `attempts: 3, backoff: { type: 'exponential', delay: 1000 }`,
      codeBottom: `\n});`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What HTTP status code is most appropriate when an API accepts a job for background processing?',
          options: [
            '202 Accepted',
            '200 OK',
            '204 No Content',
            '302 Found'
          ],
          correctIndex: 0,
          explanation: 'HTTP 202 Accepted indicates that the request has been accepted for processing, but processing has not completed.'
        },
        {
          text: 'What is a Dead-Letter Queue (DLQ)?',
          options: [
            'A holding queue where failed jobs are moved after exhausting all configured retry attempts',
            'A queue that deletes all incoming messages immediately',
            'A deprecated email server',
            'An unencrypted database table'
          ],
          correctIndex: 0,
          explanation: 'DLQs isolate persistently failing messages so engineers can diagnose bugs without blocking remaining tasks.'
        },
        {
          text: 'Why must job consumers in distributed systems be designed to be idempotent?',
          options: [
            'Because distributed networks provide at-least-once delivery; network retries may execute the same job twice',
            'Because queues only support read-only operations',
            'Because Redis does not support JSON',
            'Idempotency is only required for GET requests'
          ],
          correctIndex: 0,
          explanation: 'Network interruptions can cause job acknowledgment drops, causing a duplicate job dispatch; idempotency prevents double billing or duplicate emails.'
        }
      ]
    },
    projectIdea: 'Build a distributed media processing pipeline with BullMQ and Redis that resizes images in parallel with progress tracking.'
  },
  {
    id: 'fs-20',
    subject: 'fs',
    title: 'Enterprise Web Security & Content Security Policy',
    difficulty: 'Advanced',
    prerequisites: ['fs-1', 'fs-8'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Configure strict Content Security Policy (CSP) headers with nonces and hashes',
      'Defend against Cross-Origin Resource Sharing (CORS) misconfigurations',
      'Harden HTTP cookies using Secure, HttpOnly, and SameSite=Strict attributes'
    ],
    summary: `Web application security requires defense-in-depth across the browser runtime, network transport, and server headers.

Key security controls include:
1. Content Security Policy (CSP): Prevents XSS by declaring approved sources for scripts, styles, and frames. Modern CSP utilizes cryptographic script nonces ('nonce-rAnd0m') rather than unsafe-inline.
2. Cross-Origin Resource Sharing (CORS): Regulates which external domains can read API responses. Wildcard 'Access-Control-Allow-Origin: *' combined with credentials creates severe data leak vulnerabilities.
3. Secure Cookies: Session cookies must enforce 'HttpOnly' (blocks JavaScript access via document.cookie), 'Secure' (transfers exclusively over TLS), and 'SameSite=Strict/Lax' (mitigates CSRF attacks).`,
    misconceptions: [
      'Misconception: CORS stops attackers from making API requests. Fact: CORS is a browser security mechanism; backend APIs can still be queried by curl, scripts, or non-browser bots without CORS restrictions.',
      'Misconception: Adding CSP allows eliminating input validation. Fact: CSP is an emergency second-line defense against script execution; sanitization and output encoding remain mandatory.'
    ],
    references: [
      VERIFIED_SOURCES.OWASP_TOP_10,
      VERIFIED_SOURCES.RFC_9110_HTTP_SEMANTICS
    ],
    examples: [
      {
        language: 'typescript',
        code: `// Secure Cookie and Security Headers in Express
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'nonce-abc123xyz'"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    }
  }
}));

res.cookie('sessionId', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
  maxAge: 3600000
});`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Secure Session Cookie Declaration',
      instruction: 'Set an HTTP cookie with strict security flags preventing XSS and CSRF extraction.',
      codeTop: `res.cookie('token', jwt, {\n  `,
      tokenPlaceholder: `httpOnly: true, secure: true, sameSite: 'strict'`,
      codeBottom: `\n});`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What does the `HttpOnly` flag on an HTTP cookie prevent?',
          options: [
            'Prevents client-side JavaScript (e.g. `document.cookie`) from accessing the cookie, mitigating credential theft via XSS',
            'Prevents cookies from being transmitted over HTTPS',
            'Disables cookies on mobile devices',
            'Forces cookies to expire after 1 hour'
          ],
          correctIndex: 0,
          explanation: 'HttpOnly prevents client scripts from reading session identifiers, rendering stolen cookies useless to basic XSS payloads.'
        },
        {
          text: 'Why is `unsafe-inline` dangerous in Content Security Policy (CSP)?',
          options: [
            'It permits execution of inline `<script>` tags, undermining the primary XSS protection of CSP',
            'It slows down CSS rendering',
            'It disables browser caching',
            'It blocks all image loads'
          ],
          correctIndex: 0,
          explanation: 'unsafe-inline allows any inline script injected by an attacker to run without validation.'
        },
        {
          text: 'What does the `SameSite=Strict` cookie attribute enforce?',
          options: [
            'The cookie is never sent in cross-site requests (e.g. following links from external websites), preventing CSRF',
            'The cookie cannot be read by backend servers',
            'The cookie is encrypted using AES-256',
            'The cookie only works on localhost'
          ],
          correctIndex: 0,
          explanation: 'SameSite=Strict ensures the cookie is withheld on cross-origin requests, blocking Cross-Site Request Forgery.'
        }
      ]
    },
    projectIdea: 'Perform a comprehensive security audit on an Express/Vue application, achieving an A+ rating on Mozilla Observatory.'
  }
]
