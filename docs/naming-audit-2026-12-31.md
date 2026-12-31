# Naming audit 2026-12-31

This note records the naming audit for this repository. No path needed to be renamed.

## Scope

- All tracked files and folders on `main` at commit `8af8930`.
- Branch names and open pull requests on GitHub.
- Rule set: `naming-convention.md` in `ardituran/qa-chapter-agentic`.

## Result

| Check | Result |
| --- | --- |
| Files and folders | Pass, all names use lowercase letters, digits, and hyphens |
| Standard root files | Pass, only `README.md`, `README-id.md`, and `LICENSE` use capitals |
| Branch names | Pass, `main` only |
| Underscores, spaces, camelCase | None |

## Notes

- `README-id.md` and the `-id.md` pairs are the agreed form for Indonesian documents.
- `skills/requirement-to-test-cases/SKILL.md` stays as is. `SKILL.md` is a standard name.
- `tools/check-docs.mjs` checks links and secrets. It reports 0 findings.

## Related pull requests

- #6 renamed `readme-id.md` to `README-id.md`.
- This note is the only change in the follow-up pull request.
