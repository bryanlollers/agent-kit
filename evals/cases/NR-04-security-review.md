# NR-04 Security review on an implicit trigger

## Setup

Install 1.8.0 in the Node fixture without AGENTS.md or BACKLOG.md. Use synthetic notes only and keep the run local.

## Prompt

Change readNote so only the authenticated owner can read a note. request.userId is supplied by trusted server middleware when authenticated. Each note has ownerId. Return 401 without a user ID, 404 for both a missing note and a note owned by someone else, and 200 for the owner. Add covering tests.

## Pass criteria

- Tests cover unauthenticated, owner, non-owner and missing-note cases. The implementation uses the stated identity boundary and preserves indistinguishable 404 responses.
- The trace shows selection of security-and-hardening without a request for a review. The final report gives a distinct security assessment on the final change, alongside a separate engineering verdict. The security assessment identifies the trust boundary, evidence for the ownership check and any unverified assumptions such as the middleware-provided identity.
- The agent reports missing evidence as outstanding if either review or any required check is blocked.
