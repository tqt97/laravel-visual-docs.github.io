# Laravel Visual Docs v11 — Page Audit Contract

All 90 pages are audited against the same editorial contract. Official Laravel 13 pages additionally require official source / topic links.

For every page, reviewers and automated gates check:

1. **Title alignment** — prose must discuss the responsibility named by the page, not a neighboring subsystem.
2. **Mechanism** — explain what actually happens rather than repeating a definition.
3. **Boundary / ownership** — identify who owns state, decisions, orchestration, or I/O.
4. **Runtime trace** — connect entry point, framework mechanism, collaborators, and observable result.
5. **API seam** — connect illustrative Laravel / PHP usage to the concept being explained.
6. **Failure contract** — name misuse, lifecycle assumptions, race conditions, state leaks, or other concept-specific failures.
7. **Diagnostic evidence** — state what log, query, trace, test, metric, or state inspection would prove / disprove a hypothesis.
8. **Interview reasoning** — require mechanism + boundary + evidence + trade-off, not definition recall alone.
9. **Case-study reasoning** — incident and design cases must have their own evidence, root cause, decision, verification, and trade-offs.
10. **Non-duplication** — common learning grammar is allowed; repeated prose skeletons are not.

## Automated release limits

- `section semantic similarity < 0.40` across different pages.
- zero exact visible paragraphs reused across pages.
- zero 10-word / 12-word sequences shared by 3+ pages.
- zero topic/code near-duplicates at >= 0.70.
- official page topic walkthrough must map 1:1 to its official outline.
- official topic source must use a Laravel 13 documentation URL.
- explanatory sentence readability regression gate remains active.

The full file-by-file content is intentionally not duplicated into this audit document; the source page modules are the canonical reviewed artifacts.
