# Security and Hardening: FINDING FORMAT

## Finding Format

```text
Entry point: PATCH /api/v1/contacts/{id}
Input: an id belonging to another account
Weakness: the contact is loaded by id without owner scoping
Asset: other accounts' contacts
Proof: a feature test as account B updating account A's contact returns 200
Fix: load through the signed-in account; the same test now returns 404
```
