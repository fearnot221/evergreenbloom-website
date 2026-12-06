# Design

## Current visual language · v6 「櫻吹雪 · 一陣風」 (adopted 2026-10-17)

**Restraint pass (2026-12-02).** At the user's request ("de AI slop", fewer elements and
effects) v6 keeps its palette, type and the hero storm but drops the catalogue showcase:
outline-and-fill titles, the falling-petal layer, marquee and tilted bands, the
inner-page title columns, the footer ribbon, the menu's outline glyph, the 404 echoes,
the 捐款 liquid word, the partners split-invert and splitting headings, the news ticker,
the label roll and scroll reveals. 松 and 櫻 on the home page are one two-column
section. The rules below describe what remains.

**Why v6.** The user judged v5 still ordinary and set Awwwards Site-of-the-Day as the
target, banning templates, card stacks, heavy rounding, gratuitous gradients, emoji,
one animation everywhere, centred everything and placeholder images; text motion should
not all "pop up", with ui.fearnot.tw's text-motion catalogue as the reference.

**Concept.** One gust of wind carries petals from 松 (rooted, still) to 櫻 (moving)
through the campus. Everything that moves travels with that wind, left to right.

| Area | Decision | Source |
| --- | --- | --- |
| Colour | Unchanged from v5: blush paper, sakura field, pine ink, one hot rose; light only (dark mode removed 2026-12-02). No gradients (the only `linear-gradient` is a one-colour highlighter band) | `tokens.css` |
| Type | LXGW WenKai TC at poster scale, solid ink; phrases atomic (`Phrases.tsx`) | `components/`, `base.css` |
| Images | No placeholders. Hero: a live canvas petal storm (`motion/PetalStorm.tsx`) inside a pine window, near petals in front of the blossom. 松 and 櫻: the glyphs are the pictures, filled with drawn textures (`public/art/cones.svg`, `petals.svg`, from `scripts/art/build-textures.mjs`). Campus: the real OpenStreetMap drawing | as listed |
| Shape | Square corners everywhere; only petals and the round festival logo are round. Header is a full-width bar with a hairline; tab bar a square bottom bar with a rose rule on the current tab; buttons square, turning rose (or ink, for ghost buttons) on hover | `base.css`, `shell.css` |
| Mark | The round 松櫻祭 festival logo (user-supplied, 2026-12-02) is the header emblem, favicon (`public/icons/icon-192.png`, circle-masked) and apple-touch icon (`apple-touch-icon.png`). Flat five-petal blossom (`Blossom` in `motifs.tsx`) stays a decorative motif | `App.tsx`, `public/icons/` |

**Home:** hero (left: school line, wordmark at headline size, status lede, actions; right: a
pine window where petals burst from the blossom; facts ledger beneath; the poster-scale
wordmark was dropped on 2026-12-02 as too heavy) · 小副標 slogan (two
centred lines, the story paragraph beneath) · 松與櫻 (two columns, each a textured glyph,
its words, title and text) · 即時導向 (pine board; status beside the title from 1200px) ·
走進中央 (campus plate and copy) · 合作夥伴 (static heading) · footer.

**Inner pages.** Every page head is a sakura field: title on the left, lede beside it on
wide screens. Section titles are solid display type. About's 松 / 櫻 are unboxed textured
glyphs (pine cones, petals).

**Footer.** The closing line 「在中央，等一個春天。」, the site index and the legal notes.

**Per-page signatures.** 互動平台: seals for the three ways to collect; 來訪須知:
highlighted cautions. Phone spacing between
inner-page sections is 4rem (9rem from 900px). The page-head pill uses a 94% opaque glass
so large titles do not smear behind it.

**Unknowns.** Key visual and photography; palette approval.

## Design direction

Establish direction from the product's users, tasks, content, and existing brand.
Until those are known, preserve options; do not select an aesthetic on the basis
of a skill's default theme, font, stack, or numerical taste settings.

Use the installed `design-taste-frontend` (Taste) principles for hierarchy,
typography, spacing, and coherent composition. Use Hallmark as a contextual
anti-pattern review, not a mandate to rotate themes or rebuild the site. Existing
product identity takes precedence over stylistic novelty.

## Typography principles

- Define semantic roles for page title, section heading, body, label, and supporting text.
- Prefer a small, coherent family and weight set; a single family is valid when it fits.
- Size headings to actual content and viewport width. Verify long titles and descenders.
- Use comfortable body leading and reading measures; 45–75 characters is a starting
  range for Latin prose, not a rule for every language or dense data interface.
- Preserve readability at 200% zoom and text enlargement. Avoid tiny muted labels.
- Choose fonts for brand fit, language coverage, readability, licensing, and load cost.
  Do not replace an established font just because a skill discourages its popularity.

## Color principles

Use semantic roles for background, surface, text, secondary text, border, accent,
focus, and status. Pair foreground and background tokens explicitly. Maintain a
coherent neutral palette and restrained emphasis; status colors may have distinct
semantic roles. Do not convey meaning with color alone. Target text contrast of
4.5:1 for normal text and 3:1 for large text; check controls and focus indicators
against adjacent surfaces. Verify every supported theme independently.

## Spacing and layout principles

Extract an existing spacing scale before adding values. If none exists, establish
one small named scale from content needs, documenting its purpose rather than
scattering arbitrary numbers. Use consistent alignment and proximity to show
relationships. Whitespace should clarify grouping rather than fill a template.

Let content determine layout and breakpoints. Use constrained reading widths,
fluid gutters, and explicit alignment. Preserve logical DOM order when composing
grids. Avoid forced viewport-height heroes, clipped text, and overflow hidden
merely to conceal layout defects. Long words, localization, and narrow viewports
must not break navigation or actions.

## Component language and visual hierarchy

Reuse existing component ownership and variants once known. Document tokens for
shape, borders, elevation, density, and icon treatment; avoid mixed visual systems.
Cards should group a meaningful object or action, not wrap every paragraph.

Make the primary task apparent without competing buttons, oversized decorative
labels, or multiple accents. Differentiate primary, secondary, and supporting
content through scale, weight, placement, and spacing. Design relevant hover,
focus, active, disabled, loading, error, empty, and success states together.

## Patterns to avoid

- Automatic hero → three feature cards → testimonial → CTA structure regardless of content.
- Unjustified gradient meshes, glowing accents, glass panels, pills, and bento grids.
- Generic claims, fabricated metrics, stock testimonials, fake customers, or fake UI chrome.
- Excessive eyebrow labels, decorative section numbers, or typography chosen for novelty.
- Repeated identical cards and spacing that flatten the content hierarchy.
- Arbitrary font, icon, corner radius, shadow, or accent changes between sections.
- Hidden navigation, low contrast, hover-only information, or motion used as decoration.
- Changing established patterns solely to make a site look less conventional.

These are review prompts, not evidence that any such pattern exists here.
A familiar pattern is acceptable when it serves the product and is executed well.

## Design decision template

The 春空 decision above follows this template. For the next consequential change, record:

- Product/audience rationale and a one-sentence design direction.
- Reference material and which principles apply to this product.
- Typography roles and selected font sources.
- Semantic color pairs, spacing scale, containers, and breakpoint rationale.
- Component shapes, border/elevation rules, and icon conventions.
- Content hierarchy and relevant component state coverage.
- Alternatives considered, accessibility checks, and performance implications.

## Validation and maintenance

Inspect affected pages at 320, 375, 414, 768, 1280, and 1920 CSS pixels, with
intermediate widths where layout changes. Check long content, keyboard focus,
zoom, supported themes, and real mobile behavior when available. Record checks
actually performed. After an authorized design change, update only affected
system rules and cite the implementation; never turn an accidental value into a
permanent design requirement.
