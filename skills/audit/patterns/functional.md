# Functional & Immutable

**MCQ label**: Functional / Immutable
**MCQ description**: Pure functions, no shared mutable state. Predictable, easy to test, composable.

## Conventions

- Functions are pure by default: same input always produces same output, no side effects.
- Use the language's immutable values and persistent data structures. Return updated values without mutating inputs.
- Side effects (I/O, network, state changes) are pushed to the edges of the system and kept explicit.
- Prefer function composition over inheritance. Avoid classes where a plain function works.
- No shared mutable state. Module level variables are constants only.
- Compose transformations when that makes the result easier to read.
- Represent absent values and expected failures explicitly using the language's conventions.
- Test pure functions with input and output assertions.
