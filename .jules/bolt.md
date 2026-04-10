## 2025-02-23 - Caching Fumadocs getPages() in API Routes
**Learning:** `source.getPages()` in Fumadocs is an expensive, synchronous operation that parses all static markdown files. If called unconditionally in serverless API routes (e.g., chat APIs) on every request, it can cause severe memory and CPU bottlenecks.
**Action:** Always memoize or cache the results of `source.getPages()` at the module level in API route handlers or utility functions when the underlying content is static during the lifetime of the Lambda/server instance.

## 2025-05-15 - Optimizing Array Searches with Maps
**Learning:** Using `Array.find()` on a collection that is frequently queried for specific values is an O(N) operation. For collections like configuration tags that are relatively static and queried by unique values, converting the collection to a `Map` provides O(1) lookups, yielding significant performance gains (up to 94% in benchmarks).
**Action:** Replace `Array.find()` with `Map.get()` for frequently accessed unique-key lookups.
