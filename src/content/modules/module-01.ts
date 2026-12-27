import type { ModuleContent } from "../types";

export const module01: ModuleContent = {
  meta: {
    id: 1,
    slug: "python-fastapi",
    title: "Python and FastAPI for Node.js developers",
    shortTitle: "Python and FastAPI",
    hours: 30,
    weeks: "Weeks 1-3",
    summary:
      "Write idiomatic, typed, tested Python and ship an async FastAPI service, by mapping what you already do in Node and TypeScript.",
    deliverable: "Catalogue service with auth, tests and streaming",
    published: true,
  },

  spend:
    "About ₹0. Everything runs locally. The one LLM call in the mini-project fits a provider free tier or a few rupees on a small model (verify current pricing).",

  // 1 ─────────────────────────────────────────────────────────────────────
  why: {
    matters: [
      "Python appears in 71% of the AI engineer listings in your job data. It is the one skill you cannot interview without.",
      "Every later module is written in Python. Time lost to syntax in module 5 or 6 comes straight out of project time.",
      "FastAPI is only 8% of listings by name, but it is the usual way an AI service is exposed to a React frontend, and it is what you will deploy in week 8.",
      "Interviews for people moving from Node often include a live Python round. Fluency matters more than breadth.",
    ],
    prerequisites: [
      "Comfortable with Node.js, Express and TypeScript (you have this).",
      "HTTP, REST, JSON and JWT at a working level (you have this).",
      "Git and a terminal.",
      "A laptop with 16 GB RAM. No GPU is needed in this module.",
    ],
  },

  // 2 ─────────────────────────────────────────────────────────────────────
  transfer: {
    map: [
      { from: "npm, package.json, package-lock.json", to: "uv, pyproject.toml, uv.lock", note: "Same idea: manifest plus lockfile. Run everything with `uv run`." },
      { from: "nvm and .nvmrc", to: "`uv python install` and .python-version", note: "One tool manages the interpreter and the packages." },
      { from: "Express app, Router, middleware", to: "FastAPI app, APIRouter, dependencies", note: "Dependencies replace most of what you use middleware for." },
      { from: "Zod schemas and TS interfaces", to: "Pydantic models", note: "Validation and types in one class, enforced at runtime." },
      { from: "async/await on the Node event loop", to: "asyncio", note: "Same model, but opt-in. One blocking call stalls every request." },
      { from: "Jest or Vitest", to: "pytest", note: "Fixtures replace beforeEach; parametrize replaces test.each." },
      { from: "ESLint and Prettier", to: "Ruff", note: "One tool for lint and format." },
      { from: "tsc", to: "A type checker such as pyright or mypy", note: "Hints are not enforced at runtime, so run the checker in your check command." },
      { from: "fetch or axios", to: "httpx", note: "Sync and async clients with the same API." },
      { from: "dotenv", to: "pydantic-settings", note: "Typed config that fails at startup when a value is missing." },
      { from: "map, filter, destructuring, spread", to: "Comprehensions, unpacking, `*` and `**`", note: "The idioms interviewers look for." },
    ],
    skip: [
      "HTTP, REST and JWT theory. You already know it; go straight to how FastAPI expresses it.",
      "Django and Flask.",
      "Poetry, pipenv and conda. Learn uv only.",
      "Metaclasses, descriptors and multiple inheritance.",
      "Threading and multiprocessing internals. One concept-level answer about the GIL is enough.",
      "Publishing packages to PyPI.",
      "WebSockets. Server-sent events cover LLM streaming.",
    ],
    newGround: [
      "Blocking versus non-blocking is your responsibility in Python. Node made that choice for you.",
      "Significant whitespace, truthiness rules and `None`.",
      "Mutable default arguments and other traps with no JavaScript equivalent.",
      "Imports and packages: how Python finds modules, and why running a file directly breaks relative imports.",
    ],
  },

  // 3 ─────────────────────────────────────────────────────────────────────
  outcomes: [
    "Set up a new project with uv, a pinned Python version, lockfile, Ruff and a type checker in under 10 minutes without notes.",
    "Write typed Python that passes a strict type check with zero errors.",
    "Solve 15 of 20 easy string, list and dict problems in under 15 minutes each, using comprehensions, `enumerate`, `zip` and dict methods instead of index loops.",
    "Run 20 outbound HTTP calls concurrently with a limit of 5, and show with timings that one blocking call stalls an async endpoint.",
    "Build a FastAPI service with at least 8 endpoints, Pydantic request and response models, auth through dependencies and one consistent error shape.",
    "Reach 80% line coverage with pytest using fixtures and parametrize, with no test touching the network.",
    "Stream a response from FastAPI and render it incrementally in a React and TypeScript client.",
  ],

  // 4 ─────────────────────────────────────────────────────────────────────
  topicGroups: [
    {
      title: "Tooling and project setup",
      hours: 2,
      topics: [
        { name: "uv: `uv init`, `uv add`, `uv run`, lockfile, pinned Python version", priority: "must", hours: 1 },
        { name: "Ruff for lint and format; a type checker in the editor", priority: "must", hours: 0.5 },
        { name: "Project layout: packages, modules, imports, `src` layout", priority: "must", hours: 0.5 },
        { name: "pip and venv by hand", priority: "good", hours: 0, note: "Read one page so you recognise it in older repos." },
        { name: "Poetry, pipenv, conda", priority: "skip", hours: 0 },
      ],
    },
    {
      title: "Core Python for JavaScript developers",
      hours: 6,
      topics: [
        { name: "Syntax map: indentation, truthiness, `None`, `==` versus `is`, f-strings", priority: "must", hours: 1 },
        { name: "list, dict, set, tuple; slicing; unpacking; comprehensions", priority: "must", hours: 1.5 },
        { name: "Functions: defaults, `*args`, `**kwargs`, keyword-only arguments, closures", priority: "must", hours: 1 },
        { name: "Iteration: `enumerate`, `zip`, `sorted(key=...)`, generators and `yield`", priority: "must", hours: 0.5 },
        { name: "Exceptions, custom exceptions, context managers with `with`", priority: "must", hours: 0.5 },
        { name: "Dataclasses, simple classes, Protocols", priority: "must", hours: 1 },
        { name: "Decorators: read fluently, write one simple one", priority: "must", hours: 0.5 },
        { name: "Pattern matching with `match`", priority: "good", hours: 0, note: "Pick it up when you first need it." },
        { name: "Metaclasses, descriptors, multiple inheritance", priority: "skip", hours: 0 },
      ],
    },
    {
      title: "Typing and data validation",
      hours: 3.5,
      topics: [
        { name: "Type hints: `list[str]`, `X | None`, `Literal`, `TypedDict`, `Protocol`", priority: "must", hours: 1 },
        { name: "Pydantic models: fields, constraints, validators, nested models, `model_validate`, `model_dump`, JSON Schema", priority: "must", hours: 2 },
        { name: "pydantic-settings for config and secrets from the environment", priority: "must", hours: 0.5 },
        { name: "Generics and type variables", priority: "good", hours: 0, note: "You will meet them in library signatures; reading is enough." },
      ],
    },
    {
      title: "Async Python",
      hours: 3.5,
      topics: [
        { name: "asyncio: coroutines, tasks, `gather`, `TaskGroup`, compared with the Node event loop", priority: "must", hours: 1.5 },
        { name: "Blocking the loop; `asyncio.to_thread`; how FastAPI runs `def` and `async def` endpoints", priority: "must", hours: 0.5 },
        { name: "httpx `AsyncClient`: timeouts, one shared client, retries with backoff, semaphores", priority: "must", hours: 1 },
        { name: "Async generators", priority: "must", hours: 0.5 },
        { name: "The GIL and free-threaded builds", priority: "good", hours: 0, note: "One interview-level answer; see the checkpoint." },
        { name: "Threading and multiprocessing in depth", priority: "skip", hours: 0 },
      ],
    },
    {
      title: "FastAPI",
      hours: 6,
      topics: [
        { name: "Path operations, path, query and body parameters, response models, status codes", priority: "must", hours: 1.5 },
        { name: "Routers and project structure", priority: "must", hours: 0.5 },
        { name: "Dependencies with `Annotated` and `Depends`; lifespan for shared resources", priority: "must", hours: 1 },
        { name: "Errors: `HTTPException`, exception handlers, the 422 validation shape", priority: "must", hours: 0.5 },
        { name: "Auth: API key and JWT bearer through dependencies; role checks; password hashing", priority: "must", hours: 1.5 },
        { name: "CORS for the React client", priority: "must", hours: 0.5 },
        { name: "Streaming responses and server-sent events", priority: "must", hours: 0.5 },
        { name: "Background tasks", priority: "good", hours: 0, note: "Useful later for ingestion jobs." },
        { name: "WebSockets", priority: "skip", hours: 0 },
      ],
    },
    {
      title: "Testing and quality",
      hours: 2,
      topics: [
        { name: "pytest: discovery, plain asserts, fixtures, parametrize", priority: "must", hours: 1 },
        { name: "Testing FastAPI: `TestClient`, dependency overrides, fakes for external calls", priority: "must", hours: 0.5 },
        { name: "Structured logging with a request ID; one `check` command for lint, types and tests", priority: "must", hours: 0.5 },
        { name: "Property-based testing", priority: "skip", hours: 0 },
      ],
    },
  ],
  otherHours: [
    { label: "Mini-project", hours: 5 },
    { label: "Checkpoint", hours: 2 },
  ],

  // 5 ─────────────────────────────────────────────────────────────────────
  weeks: [
    {
      week: 1,
      theme: "Python you can write without looking things up",
      sessions: [
        {
          id: "A",
          hours: 2,
          title: "Setup and the syntax map",
          tasks: [
            "Install uv, run `uv init catalog-kata`, and pin the Python version.",
            "Add Ruff and a type checker as dev dependencies. Turn on format-on-save and inline type errors in your editor.",
            "Port 20 small JavaScript snippets to Python in a scratch file: truthiness, `None`, `==` versus `is`, f-strings, slicing.",
          ],
          output: "`notes/js-to-python.md`: your own 20-row mapping table.",
        },
        {
          id: "B",
          hours: 2,
          title: "Data structures and functions",
          tasks: [
            "Write 12 small functions over lists and dicts: group by key, dedupe keeping order, invert a dict, top N by a field.",
            "Rewrite each loop as a comprehension where it stays readable. Leave it as a loop where it does not.",
            "Reproduce the mutable default argument bug, then fix it.",
          ],
          output: "`kata/collections.py` with 12 functions, Ruff clean.",
        },
        {
          id: "C",
          hours: 2,
          title: "Iteration, errors and decorators",
          tasks: [
            "Practise `*args`, `**kwargs` and keyword-only arguments on three of yesterday's functions.",
            "Write a generator that reads a large CSV one row at a time, and a context manager that times a block.",
            "Define one custom exception and raise it from the right layer.",
            "Write a `@timed` decorator and apply it to two functions.",
          ],
          output: "`kata/streams.py` and `kata/timing.py`.",
        },
        {
          id: "D",
          hours: 4,
          title: "Classes, types, tests and structure",
          tasks: [
            "Model a `PriceRule` Protocol with two dataclass implementations.",
            "Add type hints everywhere and reach zero errors in the checker's strict mode.",
            "Move the code into a package under `src/` and fix every import.",
            "Write 15 pytest tests using at least one fixture and one parametrized test.",
            "Do exercises 1 and 2.",
          ],
          output: "A typed, tested package; exercises 1 and 2 committed.",
        },
      ],
    },
    {
      week: 2,
      theme: "Validated, async and served over HTTP",
      sessions: [
        {
          id: "A",
          hours: 2,
          title: "Pydantic",
          tasks: [
            "Model `Product`, `Variant` and `Money` with constraints, a nested model and one custom validator for the SKU format.",
            "Parse 50 messy product records. Collect validation errors into a report instead of stopping at the first.",
            "Export the JSON Schema and compare it with what you would write in Zod.",
          ],
          output: "`catalog/models.py` and a validation report for the 50 records.",
        },
        {
          id: "B",
          hours: 2,
          title: "asyncio",
          tasks: [
            "Run three coroutines one after another, then with `gather`, then inside a `TaskGroup`. Print timings for each.",
            "Put `time.sleep` inside a coroutine and watch the others stall. Fix it with `asyncio.sleep`, then with `asyncio.to_thread`.",
            "Write down three differences from the Node event loop in your own words.",
          ],
          output: "`notes/asyncio-vs-node.md` with your timings.",
        },
        {
          id: "C",
          hours: 2,
          title: "httpx, async generators and config",
          tasks: [
            "Serve a folder of JSON files locally with `python -m http.server` and fetch 20 of them through one `AsyncClient`.",
            "Add a semaphore of 5, a timeout, and retry with exponential backoff.",
            "Yield results as they complete from an async generator.",
            "Load the base URL, timeout and one secret with pydantic-settings. Confirm `.env` is git-ignored.",
          ],
          output: "Exercise 4 passing, with sequential and concurrent timings recorded.",
        },
        {
          id: "D",
          hours: 4,
          title: "FastAPI core",
          tasks: [
            "Start the app with `fastapi dev`. Build product CRUD on an in-memory repository with response models and correct status codes.",
            "Split endpoints into routers. Inject the repository with `Annotated` and `Depends`.",
            "Create one shared httpx client in the lifespan function.",
            "Return one error shape for 404 and 422 through exception handlers.",
            "Test with `TestClient` and a dependency override. Do exercise 3.",
          ],
          output: "A running CRUD service with tests; exercise 3 committed.",
        },
      ],
    },
    {
      week: 3,
      theme: "A service you could hand to a teammate",
      sessions: [
        {
          id: "A",
          hours: 2,
          title: "Auth and CORS",
          tasks: [
            "Add an API-key dependency for service-to-service calls.",
            "Add JWT login with a role claim, and a role-check dependency. Follow the password hashing approach in the current FastAPI security tutorial.",
            "Test 401 and 403 separately.",
            "Allow only your local React origin in CORS.",
          ],
          output: "Protected write endpoints with auth tests.",
        },
        {
          id: "B",
          hours: 2,
          title: "Streaming, logging and the quality gate",
          tasks: [
            "Add a server-sent events endpoint that streams words from a fake generator. Read it from a small React page with fetch and a stream reader.",
            "Add JSON logs with a request ID set in middleware.",
            "Create one `check` command that runs Ruff, the type checker and pytest with coverage.",
            "Start the mini-project repository from this code.",
          ],
          output: "Exercise 6 working; `check` passes.",
        },
        {
          id: "C",
          hours: 2,
          title: "Mini-project build",
          tasks: [
            "Add filtering, sorting and capped pagination to the list endpoint.",
            "Add the bulk import endpoint with a per-record validation report.",
            "Add the price-check endpoint with timeout and retry against a stub.",
          ],
          output: "All mini-project endpoints present.",
        },
        {
          id: "D",
          hours: 4,
          title: "Finish the mini-project, then the checkpoint",
          tasks: [
            "Add the description endpoint behind a `TextGenerator` Protocol, with a fake for tests and one real provider.",
            "Close every definition-of-done line and tag `v0.1`. (2 hours)",
            "Take the practical test under time. (1.5 hours)",
            "Answer the 10 interview questions aloud and score yourself. (30 minutes)",
          ],
          output: "Mini-project tagged; checkpoint result written down.",
        },
      ],
    },
  ],

  // 6 ─────────────────────────────────────────────────────────────────────
  exercises: [
    {
      level: "Easy",
      title: "Port a Node utility: order summary CLI",
      brief:
        "Take a JSON file of orders and print revenue by category and the top 5 products. Write it the way you would in Node first, then make it idiomatic Python.",
      acceptance: [
        "Runs with `uv run` from a clean clone.",
        "No `range(len(...))` loops.",
        "Every function has type hints; the type checker reports zero errors.",
        "Five tests pass; Ruff reports nothing.",
      ],
    },
    {
      level: "Easy",
      title: "Twelve idiom drills",
      brief:
        "Implement dedupe, group_by, chunk, flatten, invert, top_n and six more of your choice over lists and dicts.",
      acceptance: [
        "Each function is 10 lines or fewer.",
        "Each has a parametrized test with at least three cases, including an empty input.",
        "Zero type errors.",
      ],
    },
    {
      level: "Medium",
      title: "Messy catalogue importer",
      brief:
        "Validate 50 product records, some deliberately broken (missing price, negative stock, bad SKU, price as a string), into Pydantic models.",
      acceptance: [
        "Valid records load; invalid ones appear in a report with record index, field and reason.",
        "The importer never raises on bad data.",
        "Money is stored as an integer in paise, never a float.",
        "The JSON Schema for `Product` is exported to a file.",
      ],
    },
    {
      level: "Medium",
      title: "Concurrent price checker",
      brief:
        "Fetch prices for 20 products from a local stub with a concurrency limit of 5.",
      acceptance: [
        "The concurrent run takes at most one third of the sequential time. Record both numbers.",
        "A timeout on one request does not fail the batch.",
        "At most 3 retries with exponential backoff.",
        "Exactly one `AsyncClient` is created.",
      ],
    },
    {
      level: "Hard",
      title: "Blocking-call hunt",
      brief:
        "Write an `async def` endpoint that calls a 2-second synchronous function. Send 20 concurrent requests and measure. Then fix it two ways: a plain `def` endpoint, and `asyncio.to_thread`.",
      acceptance: [
        "README records p50 and p95 before and after each fix.",
        "After the fix, 20 concurrent requests finish in roughly the time of one.",
        "A five-sentence explanation of why the first version is slow, in your own words.",
      ],
    },
    {
      level: "Hard",
      title: "Streaming end to end",
      brief:
        "A server-sent events endpoint and a React and TypeScript page that renders text as it arrives, with a cancel button.",
      acceptance: [
        "The first chunk is on screen within 300 ms locally.",
        "Cancelling in the browser stops the server generator; a log line proves it.",
        "It works across origins through your CORS allow-list.",
        "One test asserts the event format.",
      ],
    },
  ],

  // 7 ─────────────────────────────────────────────────────────────────────
  miniProject: {
    title: "Catalogue service",
    summary:
      "A FastAPI service for an e-commerce product catalogue. You keep building on it: module 2 swaps the in-memory store for Postgres, module 4 adds LLM features, and week 8 deploys it to AWS.",
    requirements: [
      "Product create, read, update, delete, and a list endpoint with filter, sort and pagination capped at 100.",
      "Pydantic models with money in integer paise, SKU validation and a status enum.",
      "JWT login with two roles: customer can read, admin can write. A separate API key for service calls.",
      "Bulk import that accepts JSON lines and returns a per-record validation report.",
      "A price-check endpoint that calls an external stub asynchronously with timeout and retry.",
      "A description endpoint that calls an LLM through a `TextGenerator` Protocol: one real provider, one fake for tests.",
      "Health endpoint, JSON logs with a request ID, and config from the environment.",
      "At least 80% coverage, with no test touching the network.",
    ],
    architecture: [
      { layer: "routers/", role: "HTTP only: parse the request, call a service, shape the response." },
      { layer: "services/", role: "Business rules. No FastAPI imports." },
      { layer: "repositories/", role: "A Protocol plus an in-memory implementation. Postgres arrives in module 2." },
      { layer: "clients/", role: "Outbound calls: the price stub and the text generator." },
      { layer: "core/", role: "Settings, logging, security helpers, error handlers." },
      { layer: "tests/", role: "Mirrors the layers; fakes live here." },
    ],
    stack: [
      { name: "Python, pinned in .python-version", use: "One release behind the newest is the safe choice for later ML libraries." },
      { name: "uv", use: "Environment, dependencies, lockfile, running commands." },
      { name: "FastAPI and Pydantic", use: "HTTP layer and validation." },
      { name: "pydantic-settings", use: "Typed configuration." },
      { name: "httpx", use: "Async outbound calls." },
      { name: "pytest with coverage", use: "Tests." },
      { name: "Ruff and a type checker", use: "Lint, format and static types." },
    ],
    done: [
      "`uv sync` then the `check` command passes on a clean clone.",
      "Coverage is 80% or higher; Ruff and the type checker report zero errors.",
      "Every endpoint has a response model, and the docs page lists its error responses.",
      "401, 403, 404 and 422 return the same error shape.",
      "No secrets in the repository; `.env.example` is present.",
      "The list endpoint's p95 is under 50 ms locally at 50 concurrent requests. Record the number.",
      "README covers how to run it, the layer sketch, three decisions with reasons, and known limitations.",
      "Tagged `v0.1`.",
    ],
  },

  // 8 ─────────────────────────────────────────────────────────────────────
  mistakes: [
    {
      mistake: "Mutable default argument, such as `def add(item, items=[])`",
      symptom: "State leaks between calls; a test passes alone and fails in a suite.",
      fix: "Default to `None` and create the list inside. Ruff's bugbear rules flag this.",
    },
    {
      mistake: "A blocking call inside `async def`",
      symptom: "Every request slows down under load while CPU stays idle.",
      fix: "Run with `python -X dev` to log slow callbacks. Use an async library, `asyncio.to_thread`, or a plain `def` endpoint.",
    },
    {
      mistake: "Forgetting `await`",
      symptom: "A 'coroutine was never awaited' warning, or a coroutine object in your JSON.",
      fix: "Keep the type checker strict; it reports unawaited coroutines before you run anything.",
    },
    {
      mistake: "Running with the wrong interpreter",
      symptom: "`ModuleNotFoundError` for a package you just installed.",
      fix: "Always use `uv run`. Check with `uv run python -c \"import sys; print(sys.executable)\"`.",
    },
    {
      mistake: "Running a module file directly, or circular imports",
      symptom: "'attempted relative import with no known parent package', or a partially initialised module.",
      fix: "Run as a module with `uv run python -m package.module`. Move shared types into their own module.",
    },
    {
      mistake: "Using `if not x` when you mean `if x is None`",
      symptom: "An empty list or 0 is treated as missing.",
      fix: "Compare with `is None` whenever empty and missing mean different things.",
    },
    {
      mistake: "Floats for money",
      symptom: "Totals are off by a paisa; equality tests fail at random.",
      fix: "Store integer minor units, or use `Decimal`.",
    },
    {
      mistake: "No response model",
      symptom: "Internal fields such as a password hash appear in the response.",
      fix: "Declare a response model on every endpoint. Treat it as an allow-list.",
    },
    {
      mistake: "A new HTTP client per request",
      symptom: "Slow outbound calls and connection errors under load.",
      fix: "Create one client in the lifespan function and inject it.",
    },
    {
      mistake: "Tests sharing state",
      symptom: "Tests pass or fail depending on order.",
      fix: "Build the repository in a fixture per test, and clear dependency overrides after each one.",
    },
  ],
  debugKit: [
    "Read tracebacks from the bottom up: the last line is the error, the frames above it are how you got there.",
    "`breakpoint()` drops you into the debugger at that line.",
    "`uv run pytest -x --pdb -k name` stops at the first failure and opens the debugger there.",
    "`python -X dev` turns on asyncio debug mode and extra warnings.",
    "A 422 from FastAPI lists `loc`, `msg` and `type` for each bad field. Reproduce it on the docs page.",
    "Use logging with levels, not print. You will need those logs in week 8.",
  ],

  // 9 ─────────────────────────────────────────────────────────────────────
  practices: {
    security: [
      "Keep secrets in the environment only. Commit `.env.example`, never `.env`, and run a secret scanner before each commit.",
      "Validate at the boundary and cap everything: string lengths, page sizes, body sizes. This habit is your first defence against unbounded consumption (LLM06 in the OWASP 2026 list).",
      "Use response models as allow-lists. The same habit later prevents sensitive information disclosure (LLM02).",
      "Deny by default. Authentication and role checks live in dependencies, and 401 and 403 each have a test.",
      "CORS takes an explicit list of origins. Never combine a wildcard with credentials.",
      "Commit the lockfile and audit dependencies. Supply chain is LLM04 in the 2026 list.",
      "Set a timeout on every outbound call.",
      "Never log tokens, passwords or request bodies that hold personal data.",
    ],
    evaluation: [
      "Treat parametrized tests as your first evaluation set: named cases, expected results, one command to run them.",
      "Measure before you claim. Record p50 and p95 in the README instead of writing 'fast'.",
      "Put every external call behind a Protocol with a fake. The same seam later lets you replay recorded LLM responses.",
      "Keep a known-issues list from day one. Both portfolio projects must report known failures.",
      "Save the importer's validation report as a golden file and compare against it in a test.",
    ],
  },

  // 10 ────────────────────────────────────────────────────────────────────
  resources: [
    {
      name: "The Python Tutorial, and the asyncio library reference",
      url: "https://docs.python.org/3/tutorial/",
      kind: "Official docs",
      use: "Chapters 3 to 9 in week 1. Read the asyncio page before session 2B.",
    },
    {
      name: "FastAPI: Tutorial - User Guide",
      url: "https://fastapi.tiangolo.com/tutorial/",
      kind: "Official docs",
      use: "Follow it in order for sessions 2D and 3A. Its security pages are the reference for password hashing and JWT.",
    },
    {
      name: "Pydantic documentation",
      url: "https://docs.pydantic.dev/latest/",
      kind: "Official docs",
      use: "Models, validators and settings for session 2A.",
    },
    {
      name: "uv documentation: Working on projects",
      url: "https://docs.astral.sh/uv/guides/projects/",
      kind: "Official docs",
      use: "Session 1A. Twenty minutes is enough.",
    },
    {
      name: "pytest documentation",
      url: "https://docs.pytest.org/",
      kind: "Official docs",
      use: "The pages on fixtures and parametrize for session 1D.",
    },
  ],

  // 11 ────────────────────────────────────────────────────────────────────
  checkpoint: {
    questions: [
      {
        q: "How does asyncio differ from the Node.js event loop?",
        a: "Both are single-threaded and cooperative. In Node the loop is always running and I/O is non-blocking by default. In Python you start the loop yourself, only async libraries cooperate, and any synchronous call blocks every task until it returns.",
      },
      {
        q: "What is the difference between a `def` and an `async def` endpoint in FastAPI?",
        a: "`async def` runs on the event loop, so it must never block. `def` runs in a thread pool, so blocking code is safe there. Blocking inside `async def` stalls every request.",
      },
      {
        q: "What is the GIL, and does it matter for a service that calls LLM APIs?",
        a: "In the standard build, one thread runs Python bytecode at a time. Waiting on network I/O releases it, so an I/O-bound service is fine with async or threads. CPU-bound work needs processes or native libraries.",
      },
      {
        q: "When do you choose a list, tuple, set or dict?",
        a: "List for ordered, changing collections. Tuple for fixed records and hashable keys. Set for membership tests and uniqueness. Dict for lookup by key. Membership in a set or dict is constant time on average; in a list it is linear.",
      },
      {
        q: "What is wrong with `def add(item, items=[])`?",
        a: "The default list is created once, when the function is defined, and shared across calls. Default to `None` and create the list inside the function.",
      },
      {
        q: "What does Pydantic give you beyond type hints?",
        a: "Runtime validation and coercion, serialisation, and JSON Schema. Hints alone are not enforced when the code runs. Structured LLM output relies on the same mechanism.",
      },
      {
        q: "How does dependency injection work in FastAPI, and why use it?",
        a: "`Depends` calls a function for each request and passes in the result, cached within that request. A dependency with `yield` can clean up afterwards. It keeps auth, config and data access out of endpoint bodies, and tests can override it.",
      },
      {
        q: "What is a generator, and when would you use one?",
        a: "A function that uses `yield` to produce values one at a time and keeps its state between them. Use it for large files, pipelines and streaming, where building the whole list would waste memory or delay the first result.",
      },
      {
        q: "How do you make a Python environment reproducible?",
        a: "Declare dependencies in pyproject.toml, commit the lockfile, pin the Python version, and keep one virtual environment per project. It is the same idea as package.json with a lockfile and a pinned Node version.",
      },
      {
        q: "How would you stream an LLM response from FastAPI to a browser?",
        a: "Return an async generator as server-sent events with the `text/event-stream` content type. The client reads it with EventSource or a fetch stream reader. Handle client disconnects, and turn off buffering at any proxy in front.",
      },
    ],
    practical: {
      title: "Build a reviews service from an empty folder",
      time: "1.5 hours",
      rules: "Official docs allowed. No AI assistant, no copying from your mini-project.",
      tasks: [
        "`POST /reviews` validates rating from 1 to 5, text up to 2,000 characters, and a product ID. It requires an API key.",
        "`GET /reviews` filters by product and minimum rating, with capped pagination.",
        "`GET /products/{id}/rating-summary` awaits two stub coroutines concurrently with a timeout.",
        "At least 8 tests, one of them parametrized.",
        "Ruff and the type checker report zero errors.",
      ],
    },
    pass: [
      "The practical test is complete, with tests green, inside 1.5 hours.",
      "You answer 8 of the 10 questions aloud, each in under 2 minutes, without notes.",
      "Every definition-of-done line of the mini-project is met.",
    ],
    ifNot:
      "Repeat the weakest session before starting module 2. Do not carry a gap in async or Pydantic forward; every later module depends on both.",
  },

  checklist: [
    "Environment: a new uv project with lint, types and tests set up in under 10 minutes.",
    "Python: 15 of 20 easy problems solved idiomatically, each in under 15 minutes.",
    "Async: blocking-call exercise done, with before and after p95 recorded.",
    "Mini-project: catalogue service meets every definition-of-done line and is tagged v0.1.",
    "Checkpoint: practical test passed in time, and 8 of 10 questions answered aloud.",
  ],

  provenance: {
    verified: [
      "Python 3.15 is the current stable release, published on 9 October 2026 (python.org, checked 26 December 2026).",
      "FastAPI's latest release is 0.163.0, dated 14 November 2026, and its docs now use uv projects by default (FastAPI release notes).",
      "uv creates projects with `uv init`, manages dependencies in pyproject.toml with a lockfile, and runs commands with `uv run` (uv docs).",
      "Python appears in 71% and FastAPI in 8% of 3,449 AI engineer listings on one job board, May 2026.",
    ],
    verify: [
      "Which Python version your later ML libraries support. Pinning one release behind the newest is the cautious choice.",
      "The password hashing library recommended in the current FastAPI security tutorial.",
      "Whether your FastAPI version has a built-in server-sent events response, or you use a streaming response with the event-stream content type.",
      "Free-tier terms and prices of whichever LLM provider you use for the description endpoint.",
    ],
    judgement: [
      "The 30-hour budget, the hour split per topic and every Must, Good and Skip label.",
      "Choosing uv, Ruff, httpx and pytest as the single toolchain.",
      "The pass standard for the checkpoint.",
    ],
  },
};
