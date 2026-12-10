# Frontend Ui Engineering — refactoring

## 7. Refactoring

Observable behavior here: rendered output, interactions, requests, state transitions, accessibility and layout. Moving state or effects can change timing, identity or request order; check them.

Separate behavior changes from refactors and obtain approval for changed behavior. For an approved replacement, update the owning feature and its consumers, remove obsolete routes and code, and preserve access to historical records. Add transitional adapters only when requested or required by the applicable project-type add-on.
