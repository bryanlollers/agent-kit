# API and Integration: WORKFLOW

## Work Procedure

1. Read the agreed contract and any evidence from earlier BUILD actions. Trace affected producers, consumers and supported versions. Use the backtracking rules in TASK_LIFECYCLE.md section 1 to resolve discrepancies.
2. Update the authoritative contract artifacts and third-party adapters in scope. Apply the relevant Best Practices to the contract and adapters.
3. Check the contract and adapters at the current slice's boundary. Exercise applicable integration success and failure cases through the normal entry point, including invalid signatures and duplicate deliveries for webhooks. Record which checks used a sandbox or a local substitute and what dependent slices still need to verify.
4. Record contract and adapter locations, compatibility implications and checks at handover.

## Completion Checklist

- [ ] The shared contract and affected producers and consumers agree.
- [ ] Supported versions and any approved breaking changes are accounted for.
- [ ] Applicable provider failure and webhook delivery cases have covering evidence.

## Reporting

Report changed contracts and integrations, affected consumers, compatibility implications and verification status.
