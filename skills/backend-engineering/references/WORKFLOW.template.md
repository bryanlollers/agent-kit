# Backend Engineering: WORKFLOW

## Work Procedure

1. Trace the affected entry point, owning rules and consumers. For a new or changed API handler, check the agreed contract before implementation.
2. Write any tests needed to cover the change, then implement the change.
3. Run the covering checks. For a changed API, check the response and relevant validation, authentication and authorization cases through the normal entry point. Resolve failures under TASK_LIFECYCLE.md section 1.
4. Before handing off to an affected consumer, record the authoritative contract location, what changed, and the checks and results that support it. Record any outstanding check with its status under TASK_LIFECYCLE.md section 1.

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Owning layers, authoritative rules and affected consumers identified.
- [ ] In a new project, the planned API resources, routes and authentication endpoints exist.
- [ ] Validation, authentication and, where records have owners, owner-scoped authorization remain enforced.
- [ ] Transactions, constraints, locking and retries preserve invariants.
- [ ] Approved rules and historical record semantics preserved.
- [ ] Migrations reviewed for every database driver and rollback; none executed without authorization.
- [ ] Superseded code within scope removed, and affected consumers have the current contract and its covering evidence.
- [ ] Covering checks run and reported accurately; checks not run (and why) identified.
