# Frontend UI Engineering: GUIDANCE

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The backend already validates it | The UI still needs accurate interaction states; server validation remains authoritative |
| A reload fixes stale data | Correct invalidation and synchronization |
| A cast makes the build pass | Establish the actual response contract |
| Removing the fieldset makes layout easier | Fix the layout without losing semantics |
| A new state library would simplify this | Use established mechanisms unless a new architecture is approved |
| A small extra button would help | Add only UI the task names |
| It is shorter, so it is better | Evaluate clarity and behavioral equivalence |

## Red Flags

- Effects with missing dependencies or no cleanup.
- Mutations triggered by rendering or unintended effect reruns.
- Duplicated server-owned rules or stale resource identity.
- Unrequested controls, visual redesign, missing labels or inaccessible controls.
- Type suppression, invented response fields or silent error handling.
- Unapproved dependencies or parallel API clients.
