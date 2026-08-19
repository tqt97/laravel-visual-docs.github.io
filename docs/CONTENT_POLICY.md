# Content Quality Policy

## Canonical questions
Every concept page must answer only what belongs to its boundary:
1. What is it?
2. Why does it exist?
3. Where does it belong?
4. What does it connect to?
5. What happens at runtime?
6. What mechanism explains the behavior?
7. Which design pattern/principle names the idea?
8. When should we use it?
9. How does architecture evolve from here?

## Duplicate-control rule
A definition lives on one canonical page. Other pages link mentally by relationship language instead of repeating full definitions. Example: Middleware owns pipeline semantics; Request Lifecycle only states that middleware participates in the lifecycle.

## Framework/application boundary
Laravel built-in mechanisms and application architecture patterns must never be described as if they had the same authority. Action, DTO, Repository and Service Layer pages explicitly say they are application choices, not mandatory Laravel conventions.

## Evidence hierarchy
1. Laravel official documentation / source references for Laravel behavior.
2. PHP manual for language/runtime behavior.
3. Primary pattern literature for non-Laravel architectural patterns.
4. Community sources only as supplementary interpretation.
