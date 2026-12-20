# License Audit Report

SWE311 Lab Exercise 1.1: License Compliance Audit and SPDX Integration

Student: Nasirudeen Aisha Annie
Matric number: 2024/1/96492SW
Date: 20 December 2026
Project: swe311-lab01 (Node.js, licensed under Apache-2.0)

## 1. What I did

1. Created the folder `swe311-lab01` and ran `npm init -y`.
2. Installed the three dependencies with `npm install express lodash mysql2`.
3. Ran `npx license-checker --summary` to check every installed package, including the ones pulled in by the three I chose.
4. Added `LICENSE` (Apache-2.0), `NOTICE` and this report.
5. Put `// SPDX-License-Identifier: Apache-2.0` on the first line of every source file and checked it with a test script.

## 2. Audit result

Command:

```
npx license-checker --summary
```

Output (also saved in `swe311-lab01/license-audit-output.txt`):

```
├─ MIT: 69
├─ ISC: 4
├─ Apache-2.0: 2
└─ BSD-3-Clause: 1
```

That is 76 entries. One of them is the project itself (Apache-2.0), so there are 75 third-party packages. The direct dependencies are:

| Package | Version | License |
|---------|---------|---------|
| express | 5.3.0 | MIT |
| lodash | 4.18.1 | MIT |
| mysql2 | 3.27.0 | MIT |

The packages that are not MIT are:

| Package | License |
|---------|---------|
| inherits 2.0.4 | ISC |
| once 1.4.0 | ISC |
| setprototypeof 1.2.0 | ISC |
| wrappy 1.0.2 | ISC |
| long 5.3.2 | Apache-2.0 |
| qs 6.17.2 | BSD-3-Clause |

The per-package list from `npx license-checker` is in `swe311-lab01/license-audit-full.txt`.

## 3. Is this suitable for a proprietary commercial product?

Yes. All the licenses found (MIT, ISC, BSD-3-Clause and Apache-2.0) are permissive. They let a company use, modify and sell the software inside a closed-source product, and none of them forces the company to publish its own source code.

What the company still has to do:

- Keep the copyright notices and license text of each dependency when it distributes the product (for example in a third-party notices file or an About screen).
- For Apache-2.0 code (the `long` package), keep the NOTICE text if the package has one and state any changes made to it.
- For BSD-3-Clause code (`qs`), not use the authors' names to promote the product.

Apache-2.0 also gives a patent license from the contributors, which is a small extra benefit for a company. There is no GPL, AGPL, LGPL, MPL or similar license in the tree, so there is nothing that needs to be removed or replaced.

This is my reading of the licenses for a class exercise. It is not legal advice, and a real company would ask a lawyer to confirm.

## 4. What if the company adds an AGPL-3.0 library later?

AGPL-3.0 is a strong copyleft license. It is like GPLv3, with one extra rule (section 13): if you modify the software and let people use it over a network, you must offer those users the source code. Normal GPL does not trigger on network use, but AGPL does.

If a company adds an AGPL library to a proprietary product, these things can happen:

- The combined program may count as a work based on the AGPL library, so the whole program may have to be released under AGPL-3.0. That would include the company's own proprietary code.
- If the product is a web service or SaaS, users who connect to it can ask for the full source, even though the company never gives them a copy of the program. This is the main difference from GPL.
- The company cannot keep the product closed and cannot add extra restrictions, because AGPL does not allow them.
- If the company ignores this, it is breaking the license. The license can be terminated, the company can be sued for copyright infringement, and it may have to stop selling the product or remove the library.
- The Apache-2.0 license of the project itself is not a problem for the AGPL library (Apache-2.0 code can be combined into an AGPL work), but the result as a whole would be under AGPL, so the proprietary goal is lost.

Ways to avoid the problem:

- Do not add AGPL libraries. Check licenses before adding a new package, for example by running the audit again in CI.
- Look for a permissive alternative that does the same job.
- Buy a commercial license from the author if they offer dual licensing.
- Keep the AGPL program as a separate service that is not linked with the proprietary code, and get legal advice first, because where the line sits is not always clear.

## 5. License compatibility matrix

The question is: can code under the license in the row be included in a combined project released under the license in the column?

| Code under (row) / project released as (column) | MIT | Apache-2.0 | GPLv3 | AGPLv3 |
|---|---|---|---|---|
| MIT | Yes | Yes | Yes | Yes |
| Apache-2.0 | Yes, but the Apache-2.0 parts keep their own terms (notice, patent clause) | Yes | Yes | Yes |
| GPLv3 | No | No | Yes | Yes (section 13 allows combining) |
| AGPLv3 | No | No | Yes (the AGPL network rule still applies to the result) | Yes |

How to read it:

- Permissive code (MIT, Apache-2.0) can go into almost anything, but its notices must be kept.
- Copyleft code (GPLv3, AGPLv3) can only go into projects that use the same copyleft license, so it cannot be put into an MIT or Apache-2.0 project and have that project stay permissive.
- Apache-2.0 is compatible with GPLv3 but not with GPLv2 (because of the patent terms). This matrix only covers GPLv3.

Quick comparison of what each license asks for:

| | MIT | Apache-2.0 | GPLv3 | AGPLv3 |
|---|---|---|---|---|
| Use in closed-source product | Yes | Yes | No | No |
| Keep copyright and license notice | Yes | Yes | Yes | Yes |
| Patent grant | Not stated | Yes | Yes | Yes |
| Must share source of derived work | No | No | Yes, when distributed | Yes, when distributed or used over a network |

## 6. SPDX headers

Every source file I created starts with this line:

```
// SPDX-License-Identifier: Apache-2.0
```

Files with the header: `index.js`, `src/db.js`, `src/utils.js`, `test/spdx.test.js`.

Check 1, the test script (`npm test`), which fails if line 1 of any `.js` file is wrong:

```
OK  index.js
OK  src/db.js
OK  src/utils.js
OK  test/spdx.test.js
SPDX header present in all 4 source files.
```

Check 2, `npm run verify:spdx` (a grep over the project, not counting `node_modules`) finds the identifier on line 1 of all four files. The output is saved in `swe311-lab01/spdx-verification.txt`.

I also started the server and checked that it still runs: `GET /health` returned status ok and `POST /summarise` returned the grouped lodash result. The `/items` endpoint needs a MySQL server, which I did not set up, so I did not test it.

## 7. Files in the submission

| File | What it is |
|------|------------|
| `LICENSE` | Official Apache-2.0 text |
| `NOTICE` | Project attribution |
| `LICENSE_AUDIT.md` | This report |
| `swe311-lab01/license-audit-output.txt` | Output of `npx license-checker --summary` |
| `swe311-lab01/license-audit-full.txt` | Per-package license list |
| `swe311-lab01/spdx-verification.txt` | Output of the SPDX checks |
| `swe311-lab01/index.js`, `src/`, `test/` | Source code, all with the SPDX header |
