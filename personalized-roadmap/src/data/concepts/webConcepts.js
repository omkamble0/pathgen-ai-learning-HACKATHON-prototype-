// src/data/concepts/webConcepts.js
// Structured concept definitions grounded in verified specifications for Full Stack Web Architecture

import { VERIFIED_SOURCES } from '../sources.js'
import { extendedWebConcepts } from './webConceptsExtended.js'

const baseWebConcepts = [
  {
    id: 'fs-1',
    subject: 'fs',
    title: 'How the Web Works: TCP/IP & HTTP Semantics',
    difficulty: 'Beginner',
    prerequisites: [],
    estimatedTimeMinutes: 35,
    objectives: [
      'Trace the lifecycle of an HTTP request from DNS lookup to TCP 3-way handshake',
      'Differentiate between idempotent (GET, PUT, DELETE) and non-idempotent (POST) methods',
      'Explain how status code classes (2xx, 3xx, 4xx, 5xx) govern client-server contracts'
    ],
    summary: `At the core of web architecture is the client-server model over the TCP/IP suite. When a user requests a URL, the browser first issues a hierarchical DNS lookup (Local Cache -> Recursive Resolver -> Root -> TLD -> Authoritative Nameserver) to resolve the hostname to an IP address.

Once resolved, an underlying TCP connection is established using a 3-way handshake (SYN, SYN-ACK, ACK), followed by TLS key exchange for HTTPS. The client transmits an HTTP request comprising a method, resource URI, headers, and optional body. The server processes the request and responds with an HTTP status code, headers, and the payload.`,
    misconceptions: [
      'Misconception: A domain name query directly contacts the destination server. Fact: It resolves via hierarchical DNS resolvers before any connection is attempted.',
      'Misconception: HTTP/1.1 and HTTP/2 open one TCP connection per asset. Fact: HTTP/2 multiplexes multiple streams over a single persistent TCP connection.'
    ],
    references: [
      VERIFIED_SOURCES.MDN_HTTP_OVERVIEW,
      VERIFIED_SOURCES.RFC_9110_HTTP_SEMANTICS
    ],
    examples: [
      {
        language: 'http',
        code: `GET /api/v1/users/42 HTTP/1.1
Host: api.pathgen.dev
Accept: application/json
Authorization: Bearer eyJhbGciOi...

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=3600

{"id": 42, "name": "Om", "status": "active"}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Idempotent HTTP Calibration',
      instruction: 'Configure an idempotent HTTP method for completely replacing an existing resource.',
      codeTop: `const response = await fetch('/api/v1/orders/104', {
  method: `,
      tokenPlaceholder: `'PUT'`,
      codeBottom: `  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ status: 'dispatched' })
});`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Which of the following HTTP methods is guaranteed to be idempotent according to RFC 9110?',
          options: ['POST', 'PUT', 'CONNECT', 'PATCH'],
          correctIndex: 1,
          explanation: 'PUT replaces the target resource entirely. Executing it multiple times with the same payload results in the identical server state.'
        },
        {
          text: 'What is the correct order of the TCP connection handshake?',
          options: ['ACK -> SYN -> SYN-ACK', 'SYN -> ACK -> FIN', 'SYN -> SYN-ACK -> ACK', 'PING -> PONG -> ACK'],
          correctIndex: 2,
          explanation: 'TCP uses SYN (synchronize), SYN-ACK (synchronize-acknowledge), and ACK (acknowledge) to establish a reliable stream.'
        },
        {
          text: 'A reverse proxy cannot reach the upstream origin application server. What HTTP status code should it return?',
          options: ['400 Bad Request', '404 Not Found', '502 Bad Gateway', '500 Internal Server Error'],
          correctIndex: 2,
          explanation: '502 Bad Gateway indicates that a server acting as a gateway or proxy received an invalid response from the inbound upstream server.'
        },
        {
          text: 'Which DNS record type maps a domain name directly to an IPv4 address?',
          options: ['CNAME', 'A Record', 'AAAA Record', 'MX Record'],
          correctIndex: 1,
          explanation: 'A records map hostnames to IPv4 addresses. AAAA records map to IPv6 addresses.'
        }
      ]
    },
    projectIdea: 'Build a lightweight CLI DNS and HTTP benchmark tool that measures time-to-first-byte (TTFB) and DNS resolution latency.'
  },
  {
    id: 'fs-2',
    subject: 'fs',
    title: 'DOM Engine & Event Architecture',
    difficulty: 'Beginner',
    prerequisites: ['fs-1'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Understand the Document Object Model (DOM) as a live tree representation of HTML',
      'Master the three phases of DOM event propagation: Capturing, Target, and Bubbling',
      'Implement Event Delegation to optimize memory footprint for dynamic lists'
    ],
    summary: `The DOM (Document Object Model) is the browser's in-memory object representation of an HTML document, structured as a node tree. The browser rendering pipeline converts bytes -> characters -> tokens -> nodes -> DOM Tree -> Render Tree -> Layout -> Paint.

When a user interacts with the UI, an Event travels down the tree (Capturing Phase), reaches the target node (Target Phase), and bubbles up to the window (Bubbling Phase). Event Delegation leverages this bubbling mechanism: rather than attaching individual event listeners to hundreds of child elements, a single listener is placed on a common parent.`,
    misconceptions: [
      'Misconception: Modifying the DOM is instantaneous. Fact: Frequent DOM mutations trigger expensive recalculations of Layout (Reflow) and Paint.',
      'Misconception: event.stopPropagation() stops other listeners on the same element. Fact: stopPropagation() stops bubbling up the tree; stopImmediatePropagation() is needed for same-element listeners.'
    ],
    references: [
      VERIFIED_SOURCES.MDN_DOM_GUIDE
    ],
    examples: [
      {
        language: 'javascript',
        code: `// High-Performance Event Delegation
const userList = document.querySelector('#user-grid');
userList.addEventListener('click', (event) => {
  const card = event.target.closest('.user-card');
  if (!card) return;
  const userId = card.dataset.id;
  console.log('Selected user:', userId);
});`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Event Delegation Optimization',
      instruction: 'Complete the event delegation handler by checking if the clicked target belongs to a delete button.',
      codeTop: `document.getElementById('task-list').addEventListener('click', (e) => {
  const btn = `,
      tokenPlaceholder: `e.target.closest('.delete-btn')`,
      codeBottom: `  if (btn) {
    const taskId = btn.dataset.id;
    deleteTask(taskId);
  }
});`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'In standard DOM Level 3 Events, what is the default order of event phases?',
          options: [
            'Target -> Bubbling -> Capturing',
            'Capturing -> Target -> Bubbling',
            'Bubbling -> Target -> Capturing',
            'Capturing -> Bubbling -> Target'
          ],
          correctIndex: 1,
          explanation: 'Events first trickle down from Window in the Capturing phase, hit the Target node, then bubble up back to Window.'
        },
        {
          text: 'What primary performance bottleneck does Event Delegation solve?',
          options: [
            'Reduces CSS reflow complexity',
            'Prevents allocating hundreds of distinct memory listener closures',
            'Disables cross-site scripting (XSS)',
            'Forces asynchronous GPU rendering'
          ],
          correctIndex: 1,
          explanation: 'Attaching one listener to a common ancestor avoids allocating memory closures for every single child node.'
        },
        {
          text: 'Which method halts both bubbling to parent elements AND subsequent listeners on the same element?',
          options: ['e.preventDefault()', 'e.stopPropagation()', 'e.stopImmediatePropagation()', 'e.cancelBubble()'],
          correctIndex: 2,
          explanation: 'stopImmediatePropagation() prevents any other listeners registered on the same element from executing, as well as stopping parent bubbling.'
        }
      ]
    },
    projectIdea: 'Create a high-performance virtualized list widget that renders 10,000 interactive items without DOM frame drops.'
  },
  {
    id: 'fs-3',
    subject: 'fs',
    title: 'Asynchronous JavaScript: Event Loop & Promises',
    difficulty: 'Intermediate',
    prerequisites: ['fs-2'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Deconstruct the V8 Call Stack, Web APIs, Microtask Queue, and Macrotask Queue',
      'Manage non-blocking asynchronous workflows using native Promises and async/await',
      'Implement structured concurrency with Promise.allSettled and Promise.race'
    ],
    summary: `JavaScript is single-threaded, executing on a synchronous Call Stack. Concurrency is orchestrated by the Event Loop. When non-blocking APIs (setTimeout, fetch, DOM events) are called, the browser hands them off to Web API background threads.

Upon completion, callbacks are queued into two distinct priority queues:
1. Microtask Queue: Promises (then/catch/finally), queueMicrotask, MutationObserver. Microtasks are completely drained after each synchronous tick before any rendering.
2. Macrotask Queue: setTimeout, setInterval, setImmediate, I/O.
Understanding microtask priority is critical for avoiding race conditions in stateful apps.`,
    misconceptions: [
      'Misconception: async/await runs code on multiple background threads. Fact: JavaScript runs in a single main thread; async/await is syntactic sugar over Promises executing sequentially across ticks.',
      'Misconception: setTimeout(fn, 0) runs immediately. Fact: It queues the callback as a macrotask, executing only after the current stack and all pending microtasks are drained.'
    ],
    references: [
      VERIFIED_SOURCES.MDN_DOM_GUIDE
    ],
    examples: [
      {
        language: 'javascript',
        code: `console.log('1: Sync');
setTimeout(() => console.log('2: Macrotask'), 0);
Promise.resolve().then(() => console.log('3: Microtask'));
console.log('4: Sync');
// Output: 1: Sync -> 4: Sync -> 3: Microtask -> 2: Macrotask`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Fault-Tolerant Concurrent Fetching',
      instruction: 'Use Promise.allSettled to fetch data from multiple endpoints without aborting when one fails.',
      codeTop: `const endpoints = ['/users', '/metrics', '/health'];
const results = await `,
      tokenPlaceholder: `Promise.allSettled(endpoints.map(url => fetch(url)))`,
      codeBottom: `;
const successful = results.filter(r => r.status === 'fulfilled');`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Which task queue has higher execution priority right after synchronous code finishes?',
          options: ['Macrotask Queue (setTimeout)', 'Microtask Queue (Promises)', 'Web API Queue', 'Render Frame Queue'],
          correctIndex: 1,
          explanation: 'The microtask queue is always drained completely prior to picking the next macrotask from the task queue.'
        },
        {
          text: 'What happens if a rejected Promise is not handled with a .catch() or try/catch in modern runtimes?',
          options: [
            'It is silently discarded',
            'It triggers an unhandledRejection event and terminates node processes with code 1',
            'It automatically retries 3 times',
            'It falls back to synchronous execution'
          ],
          correctIndex: 1,
          explanation: 'Modern Node.js and browser runtimes emit unhandledRejection and terminate Node processes to prevent undefined states.'
        },
        {
          text: 'How does Promise.all() behave when one out of ten promises fails?',
          options: [
            'It waits for all others to finish, then returns the 9 results',
            'It immediately rejects with the error of that single failed promise (fast-fail)',
            'It re-executes the failed promise',
            'It resolves with null for the failed index'
          ],
          correctIndex: 1,
          explanation: 'Promise.all is fail-fast: if any promise in the iterable rejects, the returned promise immediately rejects.'
        }
      ]
    },
    projectIdea: 'Build an asynchronous request retry orchestrator with exponential backoff and jitter algorithms.'
  },
  {
    id: 'fs-4',
    subject: 'fs',
    title: 'TypeScript: Type Systems, Generics & Discriminated Unions',
    difficulty: 'Intermediate',
    prerequisites: ['fs-3'],
    estimatedTimeMinutes: 50,
    objectives: [
      'Model exhaustive state machines using TypeScript Discriminated Unions',
      'Create reusable generic constraints with `extends` and `keyof`',
      'Leverage conditional types and utility types (`Omit`, `Partial`, `ReturnType`)'
    ],
    summary: `TypeScript provides structural type checking layered over JavaScript, erased completely during compilation. Rather than treating types as mere cosmetic annotations, production TypeScript architectures use types as formal specifications.

Discriminated Unions combine a common literal property (the 'discriminant' tag) with union types, allowing the TypeScript compiler to exhaustively verify branch safety in switch statements without runtime type assertions. Generic constraints enable functions and data structures to accept arbitrary types while enforcing strict interface boundaries.`,
    misconceptions: [
      'Misconception: TypeScript adds runtime overhead and slows execution. Fact: TypeScript is purely compile-time; emitted JavaScript has identical performance to handwritten JS.',
      'Misconception: `any` and `unknown` are interchangeable. Fact: `any` disables all type checking; `unknown` enforces type narrowing before any operation is allowed.'
    ],
    references: [
      VERIFIED_SOURCES.TS_HANDBOOK
    ],
    examples: [
      {
        language: 'typescript',
        code: `type AsyncState<T> = 
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

function renderState<T>(state: AsyncState<T>) {
  switch (state.status) {
    case 'success':
      return state.data; // TypeScript safely narrows to T!
    case 'error':
      return state.error.message;
    default:
      return null;
  }
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Generic Constraint Enforcement',
      instruction: 'Constrain generic type T to objects possessing an id property.',
      codeTop: `function findRecordById<T `,
      tokenPlaceholder: `extends { id: string | number }`,
      codeBottom: `>(records: T[], targetId: string | number): T | undefined {
  return records.find(r => r.id === targetId);
}`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is the primary difference between `unknown` and `any` in TypeScript?',
          options: [
            '`unknown` cannot be assigned to anything else without explicit type narrowing or casting, whereas `any` bypasses all checks',
            '`any` is faster at runtime than `unknown`',
            '`unknown` is deprecated in modern TypeScript',
            '`any` requires compile-time generics'
          ],
          correctIndex: 0,
          explanation: '`unknown` represents any value safely: the compiler forces you to perform a type check (typeof, instanceof, or custom guard) before accessing properties.'
        },
        {
          text: 'What constitutes a valid Discriminated Union in TypeScript?',
          options: [
            'A set of object types sharing a common literal property with unique values',
            'An enum combined with a class interface',
            'A function returning multiple primitives',
            'A tuple of length 2'
          ],
          correctIndex: 0,
          explanation: 'Discriminated unions require a shared literal property (e.g. `type: "success" | "error"`) that TypeScript uses to narrow the union in control flow.'
        },
        {
          text: 'Which TypeScript utility type constructs a type with all properties of T set to optional?',
          options: ['Required<T>', 'Partial<T>', 'Readonly<T>', 'Record<K, T>'],
          correctIndex: 1,
          explanation: '`Partial<T>` maps every property in `T` to be optional (`key?: T[key]`).'
        }
      ]
    },
    projectIdea: 'Build a type-safe API client SDK with compile-time route validation and auto-inferred response types.'
  },
  {
    id: 'fs-5',
    subject: 'fs',
    title: 'React Core: Reconciliation, Virtual DOM & Hook Lifecycle',
    difficulty: 'Intermediate',
    prerequisites: ['fs-4'],
    estimatedTimeMinutes: 50,
    objectives: [
      'Deconstruct the React Fiber reconciler and diffing algorithm ($O(n)$ heuristic)',
      'Prevent stale closures in `useEffect` and `useCallback`',
      'Optimize component tree re-renders using immutable state patterns and memoization'
    ],
    summary: `React abstracts imperative DOM mutations through declarative component trees. When state changes, React constructs a new Virtual DOM tree of Fiber nodes and executes the Reconciliation phase.

The diffing algorithm operates under two heuristic assumptions:
1. Two elements of different types produce different trees.
2. The developer can hint at stable identity across renders using the \'key\' prop.
Hooks (\'useState\', \'useEffect\', \'useMemo\') execute in linear order tied to the component's Fiber instance on the heap. Mastering hook dependencies and memoization boundaries prevents expensive cascading reflows.`,
    misconceptions: [
      'Misconception: `useMemo` should wrap every single calculation. Fact: `useMemo` carries its own memory and comparison overhead; only use it for expensive operations or preserving referential equality.',
      'Misconception: Using an array index as a `key` is safe for dynamic lists. Fact: Reordering or deleting items causes component state to attach to the wrong element, corrupting form inputs.'
    ],
    references: [
      VERIFIED_SOURCES.REACT_DEV_DOCS
    ],
    examples: [
      {
        language: 'jsx',
        code: `import { useState, useEffect, useCallback } from 'react';

export function UserDirectory({ fetcher }) {
  const [users, setUsers] = useState([]);
  
  const loadUsers = useCallback(async (signal) => {
    const data = await fetcher({ signal });
    setUsers(data);
  }, [fetcher]);

  useEffect(() => {
    const controller = new AbortController();
    loadUsers(controller.signal);
    return () => controller.abort(); // Cleanup prevents race conditions
  }, [loadUsers]);

  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Effect Cleanup Configuration',
      instruction: 'Return the cleanup function in useEffect to abort stale network requests on unmount.',
      codeTop: `useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return `,
      tokenPlaceholder: `() => controller.abort()`,
      codeBottom: `;
}, [query]);`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Why does React require stable keys when rendering dynamic lists?',
          options: [
            'To format HTML attributes for CSS selectors',
            'To allow the Fiber reconciler to match existing DOM nodes across renders instead of recreating them',
            'To encrypt array items in memory',
            'To force synchronous DOM reflows'
          ],
          correctIndex: 1,
          explanation: 'Stable keys inform React which items changed, were added, or were removed, preserving DOM identity and component state.'
        },
        {
          text: 'What issue occurs when an effect references state without declaring it in the dependency array?',
          options: [
            'Stale Closure trap: the effect captures outdated variable values from a previous render cycle',
            'React crashes with an immediate SyntaxError',
            'The component is permanently unmounted',
            'DOM mutations become asynchronous'
          ],
          correctIndex: 0,
          explanation: 'A stale closure occurs when a function retains references to variables from an earlier render cycle because the dependency array was omitted.'
        },
        {
          text: 'What phase of React Fiber execution can be paused, resumed, or aborted by React concurrency?',
          options: ['Commit phase', 'Render/Reconciliation phase', 'DOM insertion phase', 'Layout effect phase'],
          correctIndex: 1,
          explanation: 'The Render phase is purely computational and can be paused or restarted; the Commit phase (DOM mutation) is synchronous.'
        }
      ]
    },
    projectIdea: 'Build a high-performance Data Grid with virtual scrolling, column filtering, and optimistic state updates.'
  },
  {
    id: 'fs-6',
    subject: 'fs',
    title: 'Node.js Runtime: Event Loop, Streams & Buffer Architecture',
    difficulty: 'Intermediate',
    prerequisites: ['fs-3'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Analyze the 6 phases of the libuv event loop: Timers, Pending, Idle/Prepare, Poll, Check, Close',
      'Stream gigabyte-scale datasets without memory exhaustion using Node.js Streams & Backpressure',
      'Allocate and manipulate binary data using raw Buffer memory'
    ],
    summary: `Node.js pairs Google's V8 JavaScript engine with libuv, a multi-platform C library providing asynchronous I/O and thread pooling.

The libuv event loop runs in a strict cyclic sequence of phases:
1. Timers (setTimeout, setInterval)
2. Pending callbacks (system I/O errors)
3. Idle/Prepare (internal libuv operations)
4. Poll (retrieves new I/O events and blocks if appropriate)
5. Check (setImmediate)
6. Close callbacks.
For high-throughput systems, Node.js Streams process data chunk-by-chunk in buffers rather than loading entire payloads into RAM, utilizing backpressure to prevent downstream buffer overflow.`,
    misconceptions: [
      'Misconception: Node.js does not use background threads. Fact: While JS executes on one thread, libuv utilizes a background thread pool (default size 4) for filesystem, DNS, and crypto operations.',
      'Misconception: process.nextTick() executes in the next event loop tick. Fact: process.nextTick() drains immediately after the current operation finishes, before the next event loop phase.'
    ],
    references: [
      VERIFIED_SOURCES.NODE_DOCS
    ],
    examples: [
      {
        language: 'javascript',
        code: `import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';

// High-performance streaming with automatic backpressure management
async function compressFile(source, destination) {
  await pipeline(
    createReadStream(source),
    createGzip(),
    createWriteStream(destination)
  );
  console.log('Compression stream completed successfully');
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Stream Pipeline Assembly',
      instruction: 'Assemble a safe streaming pipeline using node:stream/promises pipeline to manage backpressure.',
      codeTop: `import { pipeline } from 'node:stream/promises';
await `,
      tokenPlaceholder: `pipeline(sourceStream, transformStream, destStream)`,
      codeBottom: `;
console.log('Stream finished without memory leaks');`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Which libuv event loop phase executes `setImmediate()` callbacks?',
          options: ['Poll phase', 'Timers phase', 'Check phase', 'Close phase'],
          correctIndex: 2,
          explanation: 'Callbacks registered with setImmediate() are processed during the Check phase, immediately after the Poll phase.'
        },
        {
          text: 'What mechanism in Node.js streams stops a fast readable source from overwhelming a slow writable destination?',
          options: ['Backpressure', 'Buffer Overflow Exception', 'Garbage Collection Freeze', 'TCP ACK dropping'],
          correctIndex: 0,
          explanation: 'Backpressure pauses the readable stream when the writable internal buffer exceeds its highWaterMark threshold.'
        },
        {
          text: 'What execution priority does `process.nextTick()` have relative to `setTimeout(fn, 0)`?',
          options: [
            '`process.nextTick()` runs first because it drains before the event loop advances to the next phase',
            '`setTimeout` runs first because of timer expiration',
            'They run concurrently on two threads',
            'Libuv randomly alternates between them'
          ],
          correctIndex: 0,
          explanation: 'process.nextTick queue is processed at the end of the current operation, before libuv proceeds to the next phase.'
        }
      ]
    },
    projectIdea: 'Build a high-throughput CSV processing microservice that parses and transforms 5GB files under a strict 100MB memory ceiling.'
  },
  {
    id: 'fs-7',
    subject: 'fs',
    title: 'RESTful API Architecture & Idempotency Engineering',
    difficulty: 'Intermediate',
    prerequisites: ['fs-1', 'fs-6'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Design resource-oriented URI hierarchies adhering to RFC 9110 standards',
      'Implement distributed idempotency keys for payment and mutating transaction endpoints',
      'Standardize RFC 7807 Problem Details for HTTP APIs error payloads'
    ],
    summary: `REST (Representational State Transfer) is an architectural style emphasizing stateless communication, uniform interfaces, and cacheable responses.

In enterprise systems, network retries can duplicate critical operations (like debiting accounts or generating orders). Idempotency ensures that identical requests receive identical outcomes without side-effects. This is implemented via unique client-generated Idempotency Keys (stored in a distributed Redis cache with atomic locks) verifying whether an operation has already executed.`,
    misconceptions: [
      'Misconception: POST is never idempotent, so it cannot be made safe. Fact: By associating an Idempotency-Key header, POST endpoints achieve distributed idempotency.',
      'Misconception: REST requires JSON. Fact: REST is payload agnostic; content negotiation (Accept / Content-Type headers) allows JSON, Protocol Buffers, or XML.'
    ],
    references: [
      VERIFIED_SOURCES.RFC_9110_HTTP_SEMANTICS
    ],
    examples: [
      {
        language: 'javascript',
        code: `// Express/Node.js Idempotency Middleware pattern
async function idempotencyMiddleware(req, res, next) {
  const key = req.headers['idempotency-key'];
  if (!key) return next();

  const cached = await redis.get(\`idemp:\${key}\`);
  if (cached) {
    const { status, body } = JSON.parse(cached);
    return res.status(status).json(body);
  }
  // Proceed and cache response on send
  next();
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Idempotency Header Check',
      instruction: 'Extract the custom idempotency key header from the incoming HTTP request.',
      codeTop: `app.post('/api/v1/payments', async (req, res) => {
  const idempotencyKey = `,
      tokenPlaceholder: `req.headers['idempotency-key']`,
      codeBottom: `;
  if (!idempotencyKey) {
    return res.status(400).json({ error: 'Missing Idempotency-Key header' });
  }
});`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What RFC specifies the standard JSON structure for HTTP error details (`type`, `title`, `status`, `detail`)?',
          options: ['RFC 7807 (Problem Details)', 'RFC 2616', 'RFC 9110', 'RFC 7519'],
          correctIndex: 0,
          explanation: 'RFC 7807 establishes the `application/problem+json` standard for expressive and consistent error responses.'
        },
        {
          text: 'Why is an Idempotency-Key critical for financial payment endpoints?',
          options: [
            'To prevent duplicate transactions if network timeouts cause automated client retries',
            'To encrypt the credit card CVV in transit',
            'To bypass TLS handshake overhead',
            'To disable database write locks'
          ],
          correctIndex: 0,
          explanation: 'If a client sends payment, but drops connection before receiving 200 OK, retrying with the same key ensures the account is not billed twice.'
        },
        {
          text: 'Which HTTP method should be used to partially update an existing resource?',
          options: ['PUT', 'PATCH', 'POST', 'UPDATE'],
          correctIndex: 1,
          explanation: 'PATCH is defined for partial resource updates; PUT replaces the resource representation in its entirety.'
        }
      ]
    },
    projectIdea: 'Build an idempotent payment gateway simulator with Redis distributed locking and simulated network drop recovery.'
  },
  {
    id: 'fs-8',
    subject: 'fs',
    title: 'Secure Authentication: JWT, OAuth2, RBAC & Cookies',
    difficulty: 'Advanced',
    prerequisites: ['fs-7'],
    estimatedTimeMinutes: 50,
    objectives: [
      'Deconstruct JSON Web Tokens (Header, Payload, Signature) and prevent `none` algorithm exploits',
      'Mitigate XSS and CSRF attack vectors using `HttpOnly`, `SameSite=Lax`, and `Secure` cookie flags',
      'Implement Role-Based Access Control (RBAC) authorization middleware'
    ],
    summary: `Production web authentication demands decoupled identity verification and tamper-proof session tokens.

JSON Web Tokens (JWT) encode claims signed cryptographically via asymmetric keys (RS256) or symmetric HMAC (HS256). Storing JWTs in browser \'localStorage\' exposes them to Cross-Site Scripting (XSS) extraction. The industry security standard stores refresh tokens in \'HttpOnly\', \'Secure\', and \'SameSite\' HTTP cookies, while short-lived access tokens (15-min lifespan) reside in volatile JavaScript memory.`,
    misconceptions: [
      'Misconception: JWT payloads are encrypted. Fact: Standard JWT payloads are Base64URL-encoded and can be read by anyone; they are signed to prevent tampering, not encrypted.',
      'Misconception: Storing JWT in localStorage is fine if sanitized. Fact: Any XSS vulnerability in third-party npm dependencies can dump localStorage; HttpOnly cookies cannot be read by JS.'
    ],
    references: [
      VERIFIED_SOURCES.OWASP_TOP_10,
      VERIFIED_SOURCES.NIST_SP_800_63B
    ],
    examples: [
      {
        language: 'javascript',
        code: `// Secure Cookie Dispatch Pattern
res.cookie('refreshToken', token, {
  httpOnly: true,  // Disallows document.cookie access in JS (blocks XSS)
  secure: true,    // Transmitted only over HTTPS
  sameSite: 'lax', // Protects against Cross-Site Request Forgery (CSRF)
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
});`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Secure Cookie Configuration',
      instruction: 'Set the HttpOnly flag on the auth cookie to protect it against XSS theft.',
      codeTop: `res.cookie('auth_session', sessionToken, {
  `,
      tokenPlaceholder: `httpOnly: true, secure: true, sameSite: 'strict'`,
      codeBottom: `});`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What major security threat occurs when storing sensitive authentication tokens in `localStorage`?',
          options: [
            'Any Cross-Site Scripting (XSS) vulnerability allows malicious scripts to extract the token directly',
            'The browser empties localStorage on every page reload',
            'Tokens in localStorage cannot be decrypted by the server',
            'LocalStorage is limited to 128 bytes'
          ],
          correctIndex: 0,
          explanation: 'Because JavaScript can read `localStorage`, any injected script can steal tokens. `HttpOnly` cookies are inaccessible to client-side scripts.'
        },
        {
          text: 'What does the `SameSite=Lax` cookie attribute do?',
          options: [
            'Prevents the cookie from being sent in cross-site requests like image loads, mitigating CSRF while allowing top-level navigation',
            'Encrypts the cookie payload with AES-256',
            'Expires the cookie after 15 minutes of inactivity',
            'Allows all cross-domain subdomains unrestricted access'
          ],
          correctIndex: 0,
          explanation: '`SameSite=Lax` ensures cookies are withheld on cross-site subrequests (e.g. cross-site form POSTs), preventing CSRF exploits.'
        },
        {
          text: 'Why is RS256 (asymmetric) preferred over HS256 (symmetric) in multi-service microservice architectures?',
          options: [
            'Microservices only need the Public Key to verify tokens without knowing the Secret Private Key used for signing',
            'RS256 tokens are 90% smaller',
            'HS256 requires internet access to verify',
            'RS256 does not use Base64'
          ],
          correctIndex: 0,
          explanation: 'With RS256, the auth service keeps the private signing key secret; all downstream services verify claims safely with the public key.'
        }
      ]
    },
    projectIdea: 'Build an OAuth2.0 and OIDC Identity Provider microservice with PKCE verification and rotating refresh tokens.'
  },
  {
    id: 'fs-9',
    subject: 'fs',
    title: 'PostgreSQL: Relational Modeling, Indexing & EXPLAIN ANALYZE',
    difficulty: 'Advanced',
    prerequisites: ['fs-8'],
    estimatedTimeMinutes: 50,
    objectives: [
      'Master B-Tree and GIN index architectures and eliminate Sequential Scans',
      'Analyze query execution plans using `EXPLAIN (ANALYZE, BUFFERS)`',
      'Enforce ACID transactional guarantees and mitigate deadlocks with row-level locks'
    ],
    summary: `PostgreSQL is an ACID-compliant object-relational database. When executing queries, the Postgres Query Planner evaluates cost algorithms to choose between Sequential Scans, Index Scans, and Bitmap Index Scans.

B-Tree indexes provide $O(\\log N)$ lookup performance for equality and range queries, but each index adds write overhead on INSERT/UPDATE operations. Composite indexes must honor the Leading Column Rule. Using \'EXPLAIN (ANALYZE, BUFFERS)\' allows engineers to inspect actual heap fetches, buffer hits, and identify missing indexes in production before latency cascades.`,
    misconceptions: [
      'Misconception: Adding indexes on every column speeds up the database. Fact: Every index increases write amplification and disk I/O; unused indexes degrade database throughput.',
      'Misconception: A query with `WHERE a = 1 AND b = 2` automatically uses an index on `(b, a)` equally. Fact: Column order in composite indexes matters significantly for partial filter matching.'
    ],
    references: [
      VERIFIED_SOURCES.POSTGRES_INDEXING
    ],
    examples: [
      {
        language: 'sql',
        code: `-- Analyzing query plan and buffer cache hits
EXPLAIN (ANALYZE, BUFFERS)
SELECT u.id, u.email, COUNT(o.id) AS total_orders
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE u.created_at >= '2026-01-01'
GROUP BY u.id, u.email;

-- Creating optimized partial B-Tree index
CREATE INDEX idx_active_users_created ON users(created_at)
WHERE status = 'active';`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Composite Index Definition',
      instruction: 'Create a composite B-tree index on user_id and status for fast order lookups.',
      codeTop: `CREATE INDEX idx_orders_user_status ON orders`,
      tokenPlaceholder: `(user_id, status)`,
      codeBottom: `;
-- Verified O(log n) composite index created`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'In PostgreSQL, what index type is the default and optimal for equality (`=`) and range (`<`, `>`) operators?',
          options: ['B-Tree Index', 'GIN (Generalized Inverted Index)', 'BRIN (Block Range Index)', 'Hash Index'],
          correctIndex: 0,
          explanation: 'B-Tree indexes maintain self-balancing sorted trees, making them the default and optimal choice for scalar equality and range queries.'
        },
        {
          text: 'What does `EXPLAIN ANALYZE` do that standard `EXPLAIN` does not?',
          options: [
            '`EXPLAIN ANALYZE` actually executes the query to return real runtime metrics and execution node timings',
            '`EXPLAIN ANALYZE` deletes the query cache',
            '`EXPLAIN ANALYZE` rewrites the SQL syntax automatically',
            '`EXPLAIN ANALYZE` locks the table exclusively'
          ],
          correctIndex: 0,
          explanation: 'Standard `EXPLAIN` only shows the planner cost estimates; `EXPLAIN ANALYZE` executes the query and reports actual elapsed time and row counts.'
        },
        {
          text: 'What index type is specifically optimized for JSONB document containment queries (`@>`) or full-text search?',
          options: ['GIN Index', 'B-Tree Index', 'BRIN Index', 'GiST Index'],
          correctIndex: 0,
          explanation: 'GIN (Generalized Inverted Indexes) store mappings from elements/keys inside composite types (like JSONB or full-text) to row pointers.'
        }
      ]
    },
    projectIdea: 'Benchmark and optimize a 1-million-row PostgreSQL database from 1,200ms sequential scans to <5ms index scans using EXPLAIN ANALYZE.'
  },
  {
    id: 'fs-10',
    subject: 'fs',
    title: 'Docker: Containerization, Multi-Stage Builds & Isolation',
    difficulty: 'Advanced',
    prerequisites: ['fs-6'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Deconstruct Linux kernel primitives underlying Docker: Namespaces, Cgroups, and OverlayFS',
      'Write optimized, minimal production container images using Multi-Stage Dockerfiles',
      'Enforce non-root security principles and vulnerability scanning'
    ],
    summary: `Containers provide operating-system-level virtualization. Unlike Virtual Machines which emulate hardware and run complete guest operating systems over a hypervisor, containers share the host Linux kernel while isolating processes through:
1. Namespaces (PID, NET, MNT, IPC, UTS) for boundary isolation.
2. Control Groups (Cgroups) for memory, CPU, and I/O resource limiting.
3. Union File Systems (OverlayFS) for layered, copy-on-write image caching.
Multi-stage builds decouple build-time toolchains (compilers, npm devDependencies) from lean production runtime images (reducing image sizes from 1.2GB down to <80MB).`,
    misconceptions: [
      'Misconception: Containers are lightweight virtual machines. Fact: Containers are standard isolated Linux processes running natively on the host kernel.',
      'Misconception: Running as default user in Docker is safe. Fact: By default, Docker runs as root (UID 0), posing container-escape privilege escalation risks.'
    ],
    references: [
      VERIFIED_SOURCES.DOCKER_DOCS
    ],
    examples: [
      {
        language: 'dockerfile',
        code: `# Stage 1: Build & Prune
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Production Minimal Runtime
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm ci --only=production
USER appuser
EXPOSE 3000
CMD ["node", "dist/server.js"]`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Multi-Stage Build Artifact Copying',
      instruction: 'Copy compiled dist artifacts from the builder stage into the production runtime image.',
      codeTop: `FROM node:20-alpine AS runner
WORKDIR /app
COPY `,
      tokenPlaceholder: `--from=builder /app/dist ./dist`,
      codeBottom: `
USER node
CMD ["node", "dist/index.js"]`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What Linux kernel mechanism is used by Docker to limit the amount of RAM and CPU a container can consume?',
          options: ['Control Groups (cgroups)', 'Namespaces', 'SELinux policies', 'OverlayFS'],
          correctIndex: 0,
          explanation: 'cgroups (Control Groups) govern resource metering and limits (memory, CPU, I/O); Namespaces govern process isolation.'
        },
        {
          text: 'What is the primary benefit of Multi-Stage Docker builds in production?',
          options: [
            'Separates build dependencies (compilers, dev tools) from the final minimal runtime image, shrinking attack surface and image size',
            'Allows running Windows containers on macOS without virtualization',
            'Disables container networking automatically',
            'Enforces continuous deployment'
          ],
          correctIndex: 0,
          explanation: 'Multi-stage builds leave compilers, tests, and heavy build tools behind, producing tiny, secure production images.'
        },
        {
          text: 'Why should production containers never run as the default `root` user?',
          options: [
            'If an attacker escapes the container, they gain root privileges on the host operating system',
            'Docker crashes if root is used',
            'Root containers cannot bind to port 80',
            'It prevents image layer caching'
          ],
          correctIndex: 0,
          explanation: 'Running as non-root (e.g. `USER node` or custom UID) follows the principle of least privilege and prevents container-breakout root takeover.'
        }
      ]
    },
    projectIdea: 'Dockerize a multi-tier web application (React, Node.js, Redis, Postgres) using Docker Compose with health checks and non-root users.'
  }
]

export const webConcepts = [
  ...baseWebConcepts,
  ...extendedWebConcepts
]

