# License Audit Report

SWE311 Lab Exercise 1.1: License Compliance Audit and SPDX Integration

Student: Nasirudeen Aisha Annie
Matric number: 2024/1/96492SW
Date: 20 December 2026
Repository: https://github.com/annie510/swe311-lab01-licensing

## 1. Setup

I created the folder `swe311-lab01`, ran `npm init -y`, and installed the dependencies with `npm install express lodash mysql2`. Then I ran the license checker on the whole dependency tree:

```
npx license-checker --summary
```

## 2. Dependency license summary

Output:

```
├─ MIT: 69
├─ ISC: 4
├─ Apache-2.0: 2
└─ BSD-3-Clause: 1
```

| License | Packages |
|---------|----------|
| MIT | 69 |
| ISC | 4 |
| Apache-2.0 | 2 |
| BSD-3-Clause | 1 |
| Total | 76 |

The total includes the project itself (Apache-2.0), so there are 75 third-party packages. The three direct dependencies are express 5.3.0, lodash 4.18.1 and mysql2 3.27.0, and all three are MIT. The only packages that are not MIT are inherits, once, setprototypeof and wrappy (ISC), long (Apache-2.0) and qs (BSD-3-Clause).

## 3. Is this suitable for a proprietary commercial product?

Yes. MIT, ISC, BSD-3-Clause and Apache-2.0 are all permissive. They allow use in a closed-source product and do not force the company to publish its own code. The company only has to:

- keep the copyright notices and license texts of the dependencies when it ships the product,
- keep any NOTICE text from Apache-2.0 packages, and
- not use the BSD authors' names to promote the product.

No GPL, AGPL, LGPL or other copyleft license is in the tree. This is my reading for a class exercise and is not legal advice.

## 4. What if the company adds an AGPL-3.0 library?

AGPL-3.0 is strong copyleft. It works like GPLv3, plus one extra rule: if the software is modified and used over a network, the users must be offered the source code. The consequences would be:

- The combined program may count as a work based on the AGPL library, so the whole program, including the proprietary code, may have to be released under AGPL-3.0.
- If the product is a web service or SaaS, users connecting to it could demand the source, even though no copy of the program is distributed.
- The company cannot add extra restrictions, so keeping the product closed would break the license.
- Ignoring this risks termination of the license, a copyright lawsuit, and having to stop selling or rewrite the product.

Ways to avoid the problem: do not add AGPL libraries (and re-run the audit whenever dependencies change), choose a permissive alternative, buy a commercial license if the author offers one, or run the AGPL software as a separate service after getting legal advice.

## 5. License compatibility matrix

Can code under the license in the row be included in a combined project released under the license in the column?

| Code under (row) / project released as (column) | MIT | Apache-2.0 | GPLv3 | AGPLv3 |
|---|---|---|---|---|
| MIT | Yes | Yes | Yes | Yes |
| Apache-2.0 | Yes, but Apache terms stay on that code | Yes | Yes | Yes |
| GPLv3 | No | No | Yes | Yes |
| AGPLv3 | No | No | Yes (AGPL network rule still applies) | Yes |

Permissive code can go into almost anything if its notices are kept. Copyleft code can only go into projects released under the same kind of copyleft license, so GPLv3 or AGPLv3 code cannot be put into an MIT or Apache-2.0 project that stays permissive.

## 6. SPDX headers

Every source file starts with:

```
// SPDX-License-Identifier: Apache-2.0
```

Files: `index.js`, `src/db.js`, `test/spdx.test.js`. `LICENSE` (Apache-2.0) and `NOTICE` are in the repository root.

Verification with `npm test`, which fails if line 1 of any `.js` file is wrong:

```
OK  index.js
OK  src/db.js
OK  test/spdx.test.js
SPDX header present in all 3 source files.
```

`npm run verify:spdx` (a grep for the identifier) shows the same three files.
