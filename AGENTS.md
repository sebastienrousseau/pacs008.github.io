<!-- SPDX-FileCopyrightText: 2026 Sebastien Rousseau -->
<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Working on pacs008.github.io with an AI agent

## Versioning and branches

- Releases increment strictly by **+0.0.1**.
- Work lands on `feat/vX.Y.Z` targeting `main`.

## Quality gates

- Run `make check` before pushing; CI must stay green.
- Commits and tags are signed (`git commit -s`).
- Never edit generated output (`public/`, `dist/`).
