# Exercise 1.2: Open-Source Governance and IP Protection

## Governance Memo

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
