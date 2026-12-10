# Frontend Ui Engineering — new project defaults

## 10. New-project defaults

Use these when the request and the stack's own conventions leave a choice open. Record each default used as an assumption the user can change. They count as approved for a new project; any library beyond them needs approval under section 2.

| Concern | Default |
|---|---|
| Language and build | TypeScript in strict mode, with the stack's standard build tool |
| Structure | The layout in section 3: bootstrap entry, `app` shell, `features/<domain>`, `shared` |
| Routing | The stack's standard router, with one route module per feature |
| Server data | Calls through the shared HTTP client in section 3. For lists, caching or refetching, the stack's standard data-fetching library |
| Client state | Component state first; a global store only for state several features share |
| Forms | Controlled forms that show the server's validation errors per field |
| Styling | The project's design system if one exists; otherwise CSS modules or the stack's standard utility CSS, with design tokens for color, spacing and type |
| Authentication | The server's session or token design. For a same-site SPA, cookie sessions with CSRF handled by the shared client; no tokens in browser storage |
| States | Loading, empty, error and success states for every data view (section 4) |
| Accessibility | WCAG 2.2 AA (section 9) |
| Tests | The stack's standard unit and component test runner, with the network mocked at the HTTP boundary |
| Checks | Formatter, linter and type check wired into the project's commands and CI |
