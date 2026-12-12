# Routing, build and UI

## 5. Routing, build and UI

- Where client routes depend on server entry routes, keep them in sync. Remove retired paths entirely and migrate stored links to their replacements. Keep lazy chunks lazy.
- Resolve generated assets through the established build integration. Do not hardcode generated asset names or edit build output.
- Reuse existing design tokens and component styles. Statically discoverable utility classes, explicit variant maps, minimal `!important`.
- Use buttons for actions, links for navigation and fieldsets for related controls. Communicate state through more than color alone.
- No overlapping or clipped text, horizontal overflow, or unrequested redesigns.
- Add only UI elements and functions named by the request or approved scope. A fix that seems to need new UI is a scope expansion.
