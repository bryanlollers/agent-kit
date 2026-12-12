# Interface and design

## 9. Interface and design

- Prefer the project's design system, tokens and existing components; new styles or components require a demonstrated design need. Keep spacing, type, color and motion consistent with them.
- Lay out for the supported screen sizes and input methods. Check the smallest and largest supported widths.
- Derive each layout from the users' tasks and data, not from a generic template. A CRM needs dense, scannable lists and a fast path from list to record. Avoid default layouts and decoration nobody asked for: marketing hero sections in an application, rows of metric cards with invented numbers, uniform card grids for data that belongs in a table, decorative gradients, glass effects, emoji used as icons, and placeholder copy.
- Include a partial-data state where a data-driven view can load incomplete results.
- Keep interface text consistent in tone and terms, and route it through the project's localization layer where one exists.
- Meet the project's accessibility level: semantic elements, labels, focus order, keyboard use and sufficient contrast. Where the project sets none, use WCAG 2.2 AA: contrast at least 4.5:1 for text and 3:1 for large text and interface controls, and pointer targets at least 24 by 24 CSS pixels or spaced apart.
- Check new screens with a keyboard-only pass: every action reachable, focus visible and in reading order, dialogs trapping and returning focus. Report anything not checked as untested, never as accessible.
- Prefer native semantics because they provide established keyboard and accessibility behavior; use ARIA where native elements cannot express the required semantics.
