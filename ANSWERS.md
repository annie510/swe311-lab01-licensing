# SWE311 Lab 1 Answers

Student: Nasirudeen Aisha Annie
Matric number: 2024/1/96492SW
Course: SWE311, Lab 1: Open-Source Ecosystems, Licensing and Intellectual Property

## Exercise 1.1: License Compliance Audit and SPDX Integration

The full report is `LICENSE_AUDIT.md` at the repository root. The audited project is in the `swe311-lab01` folder.

- Created `swe311-lab01` and ran `npm init -y`.
- Installed express 5.3.0, lodash 4.18.1 and mysql2 3.27.0 (all MIT).
- Ran `npx license-checker --summary`. Result: MIT 69, ISC 4, Apache-2.0 2, BSD-3-Clause 1. That is 76 entries, including the project itself. No GPL, AGPL or other copyleft license was found.
- The licenses found are suitable for a proprietary commercial product if the copyright and license notices are kept. Adding an AGPL-3.0 library could force the company to release its source code, including to users of a network service. The report explains this and has the compatibility matrix for MIT, Apache-2.0, GPLv3 and AGPLv3.
- Added the Apache-2.0 `LICENSE` and a `NOTICE` file.
- Added `// SPDX-License-Identifier: Apache-2.0` to every source file and checked it with `npm test` (output in `swe311-lab01/spdx-verification.txt`).

## Exercise 1.2: Open-Source Governance and IP Protection

### Governance Memo

To: Management and Engineering Team
From: Software Engineering Team
Date: 20 December 2026
Subject: Rules for using open-source software in our products

Almost every product we build depends on open-source code, and that saves us a lot of time. But each package comes with a license, and a license is a legal agreement. If we break it, we could lose the right to use the package, face a lawsuit, or be forced to publish our own source code. This memo sets out simple rules so that we keep the benefits and avoid those risks.

1. Approval before use. No one adds a new open-source package to a product without approval. Packages under permissive licenses such as MIT, ISC, BSD and Apache-2.0 can be approved quickly by a senior engineer, because they allow use in closed-source products if we keep the notices. Packages under GPL, AGPL or similar copyleft licenses must go to a legal review first, since they may require us to share our code. Packages with no license, or a license nobody understands, are not allowed. Every approval is written down with the package name, version, license, reason and approver. If a package is only used in an internal tool that we never distribute, the review can be lighter, but it is still recorded.

2. A record of what we use. For each product we keep a list of all open-source components, including the packages that our packages pull in. Tools like license-checker can create this list for Node.js projects. We run it again whenever dependencies change and before every release, and we fail the build if a forbidden license appears. This list is also what we show customers who ask what is inside our software, and it saves days of searching if a license problem or a security alert is reported later.

3. Keep the notices. We never delete copyright notices or license texts from other people's code. Where a license needs a NOTICE file or an acknowledgement, we include it with the product. Our own files carry an SPDX header so the license of each file is clear. When we ship a product, the NOTICE file and a list of third-party licenses go with it, for example in an About page or a documentation folder, so that customers can see them.

4. Contributions in and out. Staff must get a manager's approval before sending company code to an outside project, so that nothing private is shared by mistake. If we accept contributions to our own open-source projects, contributors must agree to a contributor license agreement or a developer certificate of origin. This proves they had the right to submit the code and lets us keep control of how the project is licensed in future.

5. Protecting our own property. Employment and contractor agreements must say that code written for the company belongs to the company. Secrets such as customer data, passwords, keys and private algorithms never go into public repositories. We consider patents and trademarks for new inventions and product names. Developers must not paste code from forums or websites into our products without checking its license, because code found online is still protected by copyright.

6. If something goes wrong. Mistakes will happen, so we want people to report them early. If a developer finds a package with a license that was not approved, or code that was copied without permission, they tell the policy owner straight away. We then decide whether to replace the package, ask the author for a different license, buy a commercial license, or remove the feature. Nobody is blamed for reporting a problem honestly, but ignoring one is a serious matter.

7. Security and responsibility. Old or abandoned packages are a common way attackers get in. We scan dependencies for known vulnerabilities, update them regularly and replace packages that are no longer maintained. One named person or team owns this process, keeps the approval records and explains these rules to new developers.

Following these seven rules costs little time, and it means we can keep using open-source software with confidence. We ask management to approve this policy, to name the team that will own it, and to review it once a year, since licenses and our products will keep changing.

## Exercise 1.3: Dual Licensing and Business Models

### What dual licensing is

With dual licensing, a company offers the same software under two licenses and lets each user pick one. Usually one is a free copyleft license such as GPL or AGPL, and the other is a paid commercial license. Anyone can use the free version, but if they distribute a modified version (or, with AGPL, run it as a network service) they must share their source code under the same license. Customers who pay for the commercial license are freed from that rule and can keep their own code private. The company can do this because it owns the copyright, so it is allowed to hand out the same code on different terms.

### Example

Imagine a small company that makes a PDF generation library. It publishes the library under AGPL on GitHub. Students and open-source projects use it for free and report bugs. A software company that wants to build the library into a closed-source product cannot accept the AGPL conditions, so it buys a commercial license instead. The fees pay for development and support, and the free version keeps the community interested.

### Advantages

- The free version spreads the product and builds a user base without any advertising.
- The company earns money from the same code base, so there is only one product to maintain.
- Businesses that cannot use copyleft code still have a legal way to use the software.
- Users of the free version find bugs and suggest improvements.

### Disadvantages and requirements

- The company must own all the copyright, or have the right to relicense every contribution. Outside contributors should sign a contributor license agreement before their code is accepted.
- The company cannot include other people's GPL or AGPL code in the commercial version, because it does not own that code.
- Some developers avoid copyleft software, and may pick a competing library under MIT or Apache-2.0.
- The company needs a sales process, clear license wording and support staff for paying customers.
- Competitors may fork the free version, which the AGPL only partly prevents.

### Other business models

Open core: the basic product is open source and extra features, such as single sign-on or advanced reports, are sold. It is easy to explain, but deciding which features stay free can annoy the community.

Support and services: the software is free under a permissive license and the company sells support contracts, training, consulting or hosting. Adoption is high, but a bigger company could host the software and earn money without giving anything back.

Hosted service (SaaS): the company runs the software for customers and charges a subscription. Customers pay for convenience, not for the code.

### Recommendation

For a library or tool that other companies embed in their own products, I would recommend dual licensing, as long as the company holds all the copyright and uses a contributor license agreement from the beginning. If the product is mainly an online service, open core or paid hosting fits better. The license should be chosen before any outside contributions arrive, because changing it later needs the agreement of every contributor.
