# Branch Protection — Xgo Crew Medical Assistant v1000.0

Recommended settings for the `main` branch (apply these in the GitHub
repository settings when this project is published; nothing is
published yet):

- Require a pull request before merging into `main` — no direct pushes.
- Require at least one approval, from the code owner
  Joel Garland (@mrj101-dotcom / moelzy), before merging.
- Require review from Code Owners (see CODEOWNERS).
- Dismiss stale approvals when new commits are pushed.
- Require conversation resolution before merging.
- Block force pushes and branch deletion on `main`.
- moelzy merges every pull request himself; contributors never merge
  their own work.

These rules match CONTRIBUTING.md: ask first, pull request only,
moelzy merges.
