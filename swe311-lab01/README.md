# swe311-lab01

**Student:** Nasirudeen Aisha Annie  
**Matric number:** 2024/1/96492SW

**SWE311 - Lab Exercise 1.1: License Compliance Audit and SPDX Integration**

Express service with a real dependency license audit, SPDX headers on every
source file, and an Apache-2.0 project license.

## Setup

```bash
npm install
```

## Dependency audit

```bash
npm run audit        # npx license-checker --summary
npm run audit:full   # npx license-checker (per-package detail)
```

Captured result:

```
├─ MIT: 69
├─ ISC: 4
├─ Apache-2.0: 2
└─ BSD-3-Clause: 1
```

## SPDX verification

```bash
npm run verify:spdx
```

## Tests

```bash
npm test
```

## Run

```bash
npm start
curl http://localhost:3000/health
```

## Files

| File | Purpose |
|------|---------|
| `LICENSE` | Official Apache License 2.0 |
| `NOTICE` | Project attribution and third-party component notice |
| `license-audit-output.txt` | Raw `npx license-checker --summary` output |
| `spdx-verification.txt` | Output of the SPDX header check |
| `license-audit-full.txt` | Raw per-package `npx license-checker` output |
