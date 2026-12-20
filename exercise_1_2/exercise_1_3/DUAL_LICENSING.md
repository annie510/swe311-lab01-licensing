# Exercise 1.3: Dual Licensing and Business Models

## What dual licensing is

With dual licensing, a company offers the same software under two licenses and lets each user pick one. Usually one is a free copyleft license such as GPL or AGPL, and the other is a paid commercial license. Anyone can use the free version, but if they distribute a modified version (or, with AGPL, run it as a network service) they must share their source code under the same license. Customers who pay for the commercial license are freed from that rule and can keep their own code private. The company can do this because it owns the copyright, so it is allowed to hand out the same code on different terms.

## Example

Imagine a small company that makes a PDF generation library. It publishes the library under AGPL on GitHub. Students and open-source projects use it for free and report bugs. A software company that wants to build the library into a closed-source product cannot accept the AGPL conditions, so it buys a commercial license instead. The fees pay for development and support, and the free version keeps the community interested.

## Advantages

- The free version spreads the product and builds a user base without any advertising.
- The company earns money from the same code base, so there is only one product to maintain.
- Businesses that cannot use copyleft code still have a legal way to use the software.
- Users of the free version find bugs and suggest improvements.

## Disadvantages and requirements

- The company must own all the copyright, or have the right to relicense every contribution. Outside contributors should sign a contributor license agreement before their code is accepted.
- The company cannot include other people's GPL or AGPL code in the commercial version, because it does not own that code.
- Some developers avoid copyleft software, and may pick a competing library under MIT or Apache-2.0.
- The company needs a sales process, clear license wording and support staff for paying customers.
- Competitors may fork the free version, which the AGPL only partly prevents.

## Other business models

Open core: the basic product is open source and extra features, such as single sign-on or advanced reports, are sold. It is easy to explain, but deciding which features stay free can annoy the community.

Support and services: the software is free under a permissive license and the company sells support contracts, training, consulting or hosting. Adoption is high, but a bigger company could host the software and earn money without giving anything back.

Hosted service (SaaS): the company runs the software for customers and charges a subscription. Customers pay for convenience, not for the code.

## Recommendation

For a library or tool that other companies embed in their own products, I would recommend dual licensing, as long as the company holds all the copyright and uses a contributor license agreement from the beginning. If the product is mainly an online service, open core or paid hosting fits better. The license should be chosen before any outside contributions arrive, because changing it later needs the agreement of every contributor.
