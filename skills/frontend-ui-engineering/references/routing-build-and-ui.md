# Frontend Ui Engineering — routing build and ui

## 5. Routing, build and UI

- Where client routes depend on server entry routes, keep them in sync. Remove retired paths entirely and migrate stored links to their replacements. Keep lazy chunks lazy.
- Use the bundler integration only: no hardcoded asset names, no editing build output.
- Reuse existing design tokens and component styles. Statically discoverable utility classes, explicit variant maps, minimal `!important`.
- Accessibility: semantic elements, buttons for actions and links for navigation, labels and fieldsets, keyboard and focus support, dialog focus management, state never shown by color alone.
- No overlapping or clipped text, horizontal overflow, or unrequested redesigns.
- Add only UI elements and functions named by the request or approved scope. A fix that seems to need new UI is a scope expansion.
