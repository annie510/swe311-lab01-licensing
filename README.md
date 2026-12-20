# SWE311 Lab 1: Open-Source Ecosystems, Licensing and Intellectual Property

Student: Nasirudeen Aisha Annie
Matric number: 2024/1/96492SW

| Path | Contents |
|------|----------|
| `LICENSE` | Apache-2.0 license |
| `NOTICE` | Project attribution |
| `LICENSE_AUDIT.md` | Audit report for Exercise 1.1 |
| `ANSWERS.md` | Written answers for Exercises 1.1, 1.2 and 1.3 |
| `exercise_1_1/` | Pointer to the audit report and project |
| `exercise_1_2/GOVERNANCE_MEMO.md` | Governance memo |
| `exercise_1_3/DUAL_LICENSING.md` | Dual licensing analysis |
| `swe311-lab01/` | Node.js project with raw audit output, SPDX headers and test |

To repeat the audit:

```bash
cd swe311-lab01
npm install
npx license-checker --summary
npm test
```
