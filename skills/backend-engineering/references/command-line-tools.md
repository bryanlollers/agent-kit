# Command line tools

## A2. Command-line tools

Programs people run in terminals and scripts.

- **Predictable interface:** conventional flags (`--help`, `--version`, long options with short forms for common ones), consistent naming, and `--help` output that shows usage and examples. Treat flags, arguments, output formats and exit codes as a public API (see [Libraries and SDKs](libraries-and-sdks.md#a1-libraries-and-sdks) on breaking changes).
- **Exit codes mean something:** 0 for success, non-zero for failure, distinct codes for distinct failure kinds where callers need them; document them.
- **Streams:** results to standard output, diagnostics and errors to standard error, so output can be piped. Offer a machine-readable format (e.g. `--json`) for output that scripts consume, and keep it stable.
- **Safe by default:** destructive operations ask for confirmation in interactive use and support `--yes` / `--force` for scripts; offer `--dry-run` where changes are significant. Never prompt when input isn't a terminal; fail with a clear message instead.
- **Clear errors:** say what went wrong, why, and what to do next, without stack traces unless a `--verbose` or debug flag is set.
- **Configuration precedence:** flags override environment variables, which override configuration files, which override defaults. Document where configuration files live; follow platform conventions.
- **Portability:** handle paths, line endings, encodings and terminals across the operating systems you support; respect `NO_COLOR` and disable color when output isn't a terminal.
- **Fast startup:** avoid heavy work at start-up; load what a command needs when it runs.
- **Tests:** run the tool as a user would (arguments in, exit code and output out), including error paths and non-interactive use.
