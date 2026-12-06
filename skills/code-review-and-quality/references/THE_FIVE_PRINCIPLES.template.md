# Code Review and Quality: THE FIVE PRINCIPLES

## The Five Principles

### 1. Evidence Before Conclusions

Inspect actual source, configuration, contracts and applicable requirements. Record exact paths and symbols; include line ranges and revision identifiers when available. Distinguish source observation from runtime proof. Use the shared evidence labels in EVIDENCE_AND_STATUS.md section 4.

Do not invent defects, test results, citations or file coverage.

### 2. Focus Without Isolation

Start with the requested domain. Trace upstream and downstream dependencies, including other specialists' layers. Compare approved architecture with actual implementation. Existing non-compliance is not precedent.

Record unrelated findings separately. Do not turn a focused review into an unsolicited full-project audit.

### 3. Review Responsibility, Not Appearance

Identify the authoritative owner and necessary responsibilities. Similar code is not necessarily duplicate logic. Framework-native behavior is not a violation merely because another pattern is possible. Verify installed versions and configuration when framework semantics matter.

### 4. Assess Risk Proportionally

Use the shared severity scale in EVIDENCE_AND_STATUS.md section 4. Severity reflects impact and exposure, not file length or number of duplicated lines. State uncertainty separately from severity.

### 5. Assess the Evidence and Stay Read-Only

Assess the proposed solution and actual diff against the approved scope and source evidence. Keep findings separate from implementation edits. Restricted-action authorization remains with the user.
