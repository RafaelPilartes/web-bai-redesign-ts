# 0004. No real banking, not indexed

**Status:** accepted · 18-12-2026

**Context.** A convincing bank lookalike could be mistaken for the real thing or misused.

**Decision.**
- Every page carries a fixed concept strip and has no login.
- There are no fields for card, account, PIN, phone or personal data. The only input is the converter amount.
- Real actions open a concept notice that links to the official site.
- The BAI logo file and card art are not used.
- The site is excluded from search with a meta tag, `robots.txt` and an `X-Robots-Tag` header.

**Consequences.** The concept cannot be used to collect anything, and it does not compete with the real site in search.
