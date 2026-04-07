## 2025-02-23 - Caching Fumadocs getPages() in API Routes
**Learning:** `source.getPages()` in Fumadocs is an expensive, synchronous operation that parses all static markdown files. If called unconditionally in serverless API routes (e.g., chat APIs) on every request, it can cause severe memory and CPU bottlenecks.
**Action:** Always memoize or cache the results of `source.getPages()` at the module level in API route handlers or utility functions when the underlying content is static during the lifetime of the Lambda/server instance.
