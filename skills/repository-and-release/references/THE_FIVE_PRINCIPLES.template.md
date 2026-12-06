# Repository and Release: THE FIVE PRINCIPLES

## The Five Principles

### 1. Check State Before Every Outward Step

Before each push, merge, tag or release, fetch and confirm the remote state matches what the step assumes. If it doesn't, stop and report; never proceed on what you were told happened.

### 2. Order Matters

Release into the release branch first, tag the commit that resulted, then merge back into the development branch. Never merge a release into the development branch before it has reached the release branch, unless the user directs it.

### 3. One Version, Everywhere

The version is bumped in every file that carries it, in one commit, and the changelog entry, tag and release notes all use the same version.

### 4. Notes Describe What Shipped

The changelog entry is written from verified changes since the last release tag. Behavior or business-rule changes in the release are listed so the user can confirm they're meant to ship.

### 5. Published History Is Fixed

Published tags and changelog entries stay fixed. Deleting and recreating a wrong tag requires explicit approval. Append a violation record if the wrong tag resulted from your own confirmed breach.
