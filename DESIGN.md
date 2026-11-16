# Home Logic design system

Home Logic is an independent Canadian information publication. Its interface should feel calm, useful and editorial: the writing and its sources lead, while the interface quietly supports browsing and comparison.

## Brand colours

| Token | Value | Role |
| --- | --- | --- |
| Navy | `#172b46` | Primary text, header/footer fields, primary actions |
| Gold | `#bd9860` | Brand mark, restrained accents, rules and focus decoration; not small text on white |
| Warm paper | `#faf9f6` | Page background |
| White | `#ffffff` | Reading surfaces and form controls |
| Ink | `#394653` | Body copy |
| Muted ink | `#536170` | Supporting text with readable contrast |
| Dark gold | `#765a33` | Small gold-family text where contrast is required |
| Rule | `#e5e0d7` | Quiet section and table dividers |

Keep links visibly distinct through navy/blue colour and underlines where they appear in prose. Gold text is reserved for larger labels or decoration unless it uses the darker text token.

## Typography

- Body and navigation: locally available Arial/Helvetica sans serif. No network font request is required.
- Editorial headings: Georgia/Times system serif, used for a distinct reading-publication voice without slowing first paint.
- H1: responsive 2.4–3.75rem, tight line-height, normal editorial tracking.
- H2: 1.5–2rem, clear section hierarchy.
- H3: 1.125–1.25rem.
- Body: 1rem/1.75 for general pages; 1.0625rem/1.85 for article leads and 1rem/2 for article paragraphs.
- Metadata and captions: at least 0.8125rem, with contrast checked against their actual surface.

## Layout and spacing

- Shared site shell: maximum 80rem, with 1.25rem mobile and 2rem desktop gutters.
- Editorial article text: about 45–48rem, with a narrower table of contents beside it at wide desktop sizes.
- Long-form legal copy: maximum 56rem.
- Use a compact spacing rhythm based on 0.5rem increments; keep section spacing distinct from card padding.
- Centered max-widths are used to control line length and align the shared shell. Editorial sections may use full-width bands where their purpose benefits from a change in surface.

## Surfaces, borders and cards

- Use white reading surfaces against warm paper, with a subtle warm-grey rule.
- Default radius: 0.5rem for controls; up to 1rem for larger reading panels. Avoid nesting rounded panels.
- Use shadows sparingly. Prefer whitespace and rules to repeated bordered boxes.
- Article lists and category discovery may vary between open rows and contained cards according to the content.

## Links, buttons and forms

- Primary action: navy fill, white label, compact rounded corners.
- Search and navigation labels describe their actual destination/action.
- Inline links use a readable navy/blue treatment; hover darkens and focus remains visible.
- Inputs have a persistent border, a visible label, and a clear focus indicator.
- Minimum comfortable touch target is approximately 44px in the primary navigation and main actions.

## Navigation

- Every route uses the shared Home Logic header and footer components.
- Navigation remains visible and wraps into a second row on narrow screens; there is no hidden menu state.
- Keep landmarks labelled and include the site-wide skip link before navigation.

## Articles, tables and forms

- Article templates keep one H1, breadcrumb, category, dates, reading time, introduction, contents list, sections, FAQs, sources, related guides and disclaimer.
- Comparison tables keep readable text and a minimum content width. On narrow screens the table region scrolls horizontally and is keyboard focusable.
- Forms use explicit labels (visually hidden labels are acceptable when the surrounding prompt already explains purpose).

## Responsive breakpoints

- Small screen: up to 639px; single column, wrapping navigation, horizontally scrollable tables.
- Medium: 640–1023px; two-column discovery layouts where content permits.
- Wide: 1024px and above; article contents rail and main reading column.
- Avoid changing font size to force wide tables into a phone viewport.

## Focus, hover and motion

- All interactive controls have `:focus-visible` outlines with a clear offset; keyboard focus is never removed.
- Hover states reinforce the existing navy/gold identity and never carry information by themselves.
- Motion is limited to short state transitions. Under `prefers-reduced-motion: reduce`, transitions and smooth scrolling are disabled.
