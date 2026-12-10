# Frontend Ui Engineering — mobile apps

## Add-ons by project type

### A4. Mobile apps

Apps installed on phones and tablets, released through app stores.

- **Old versions stay in use:** users don't all update. Handle the server's minimum-supported-version signal and prompt for updates.
- **Offline and poor networks:** assume requests fail, stall or arrive out of order. Cache what users need, queue writes for retry with idempotency keys, show clear offline and retry states, and never lose user input.
- **Lifecycle:** the operating system can pause or kill the app at any time. Save state before backgrounding, restore it on return, and don't rely on in-memory state surviving.
- **Permissions:** request each permission only when its feature is used, explain why, and handle refusal gracefully.
- **Secure storage:** store tokens and secrets in the platform's documented secure storage, never in plain preferences or files; never embed server secrets in the app, since the binary can be inspected.
- **Performance and battery:** keep work off the main thread, avoid unnecessary background activity and polling, and size images for the device.
- **Platform conventions and accessibility:** follow each platform's navigation, gesture and design guidelines; support dynamic text sizes, screen readers and sufficient contrast (section 5).
- **Store releases are slow and permanent.** Use feature flags and staged rollouts for risky changes because a shipped version can't be recalled.
- **Tests:** unit tests for logic, UI tests on the oldest and newest supported operating system versions and on small and large screens, and tests for offline, slow network and process-death recovery.
