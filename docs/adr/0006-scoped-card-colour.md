# 0006. Card colour only in the card section

**Status:** accepted · 18-12-2026

**Context.** An early version tinted the whole page with the selected card's colour. With cards such as Kamba or FLEX this turned unrelated sections green or brown, away from the brand.

**Decision.** The selected card's ground colour (`look.pageTint`) is set as a CSS variable on the card section only: the home showcase and the Particulares cards section. There is no global theme. Everything else uses brand blues and neutrals.

**Consequences.** The colour feedback stays where the card is, and the rest of the site reads as BAI.
