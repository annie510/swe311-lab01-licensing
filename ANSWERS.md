# SWE311 Lab 1 Answers

Student: Nasirudeen Aisha Annie
Matric number: 2024/1/96492SW

## Exercise 1.1

- All 75 third-party packages (plus the project itself, 76 entries) use permissive licenses: MIT 69, ISC 4, Apache-2.0 2, BSD-3-Clause 1. This is suitable for a proprietary commercial product as long as the notices are kept.
- Adding an AGPL-3.0 library later could force the company to release its own source code, also to users of a network service, so it should be avoided or replaced.
- `LICENSE` (Apache-2.0) and `NOTICE` are in the repository root, and every source file has the SPDX header, checked with `npm test`.
- The full report with the summary table and compatibility matrix is in `LICENSE_AUDIT.md`.
