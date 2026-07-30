# Brand Guidelines — byshennan.com

> Derived from the live codebase. These guidelines describe the existing visual system and provide rules for extending it consistently.

---

## 1. Identity

**Name:** Shen Nan, Wong  
**Site:** byshennan.com  
**Tagline:** Builder-investor based in Southeast Asia.  
**Positioning:** Personal site for a technical founder-investor who builds data infrastructure, AI systems, and backs founders doing the same.

### Voice & Tone
- **Direct.** Low-ceremony, no buzzwords, no inflated titles.
- **Lowercase-first.** Nav items, CTAs, and short labels are lowercase (`home`, `about`, `connect on linkedin`). Proper nouns and sentence starts are still capitalised.
- **Understated.** Let the work speak. No superlatives, no "passionate about".
- **Founder-adjacent.** Assumes readers are builders or investors — peer-to-peer, not broadcast.

---

## 2. Color

### Light mode

| Role | Value | Usage |
|------|-------|-------|
| Background | `#ffffff` (white) | Page background |
| Text — primary | `#000000` (black) | Headings, nav active |
| Text — secondary | `text-neutral-500` (`#737373`) | Body copy, nav inactive |
| Text — muted | `text-neutral-400` (`#a3a3a3`) | Meta, stats, links |
| Surface — hover | `bg-neutral-100` (`#f5f5f5`) | Active nav pill |
| Border / divider | `#e5e7eb` (`gray-200`) | HR, table borders |
| Table header bg | `#f9fafb` (`gray-50`) | Prose thead |

### Dark mode

| Role | Value | Usage |
|------|-------|-------|
| Background | `#111010` | Page background (near-black, slightly warm) |
| Text — primary | `#ffffff` | Headings, nav active |
| Text — secondary | `text-neutral-400` (`#a3a3a3`) | Body copy, nav inactive |
| Surface — hover | `bg-neutral-800` (`#262626`) | Active nav pill |
| Border / divider | `#374151` (`gray-700`) | Table borders |
| Table header bg | `bg-neutral-900` (`#171717`) | Prose thead |

### Accent

| Role | Value | Usage |
|------|-------|-------|
| Selection highlight | `#47a3f3` | `::selection` background — a muted sky-blue |
| Selection text | `#fefefe` | Text on selection |
| Code highlight | `bg-slate-500/10` | Highlighted lines / words in code blocks |
| Code title bar | `bg-[#1c1c1c]` / `text-neutral-200` | Filename pill above code blocks (always dark) |

**Accent rule:** The blue (`#47a3f3`) is subtle and functional — it appears only on text selection. Do not introduce new accent colours without strong justification. The palette is intentionally near-monochromatic.

---

## 3. Typography

### Typefaces

| Family | Variable | Source | Usage |
|--------|----------|--------|-------|
| **Kaisei Tokumin** | `--font-kaisei` | Local WOFF2 (`kaisei-tokumin-latin-700-normal.woff2`) | Display / headings (weight 700 only) |
| System sans-serif | Tailwind default (`font-sans`) | Browser stack | Body, UI text |
| System monospace | Tailwind default (`font-mono`) | Browser stack | Code, file-path labels |

### Scale (Prose)

| Level | Weight | Letter-spacing | Line-height |
|-------|--------|----------------|-------------|
| H1 | 700 | `-0.025em` | 1.2 |
| H2 | 600 | `-0.02em` | 1.3 |
| H3 | 600 | `-0.015em` | 1.4 |
| Body `<p>` | 400 | default | 1.8 |

### UI Text

- Home page name: `text-3xl font-bold font-serif` (Kaisei Tokumin, 700)
- Nav items: `font-serif` — same face, regular weight; active item switches to `font-bold`
- Body / descriptive text: `text-neutral-500 dark:text-neutral-400` — deliberately muted

### Rules
- Headings use Kaisei Tokumin for its editorial, slightly literary feel.
- Body copy always uses the system sans stack — no secondary display font.
- Tight negative letter-spacing on headings (`-0.015em` to `-0.025em`) is intentional; do not remove.
- Line-height 1.8 on body prose gives generous reading rhythm — keep it.

---

## 4. Layout

### Container
- Max-width: `max-w-4xl` (~896px)
- Outer margin: `mx-4` on mobile, `lg:mx-auto` on large screens
- Top margin: `mt-8` mobile → `md:mt-20` → `lg:mt-32`
- Bottom margin: `mb-40` (breathing room before page end)

### Grid Structure
Two-column sidebar + main content on `md` and up:

```
┌──────────────┬──────────────────────────────────────┐
│  Sidebar     │  Main content                        │
│  w-[180px]   │  flex-auto, min-w-0                  │
│  sticky      │  px-2 (mobile) / px-0 (desktop)      │
└──────────────┴──────────────────────────────────────┘
```

On mobile: stacked, sidebar collapses to icon-only nav row.

### Spacing conventions (Tailwind scale)
- Section gap: `my-5`, `my-8`
- Nav item padding: `py-[5px] px-[10px]`
- Prose margins: `mt-2em / mb-0.75em` for H2 blocks

---

## 5. Components

### Navigation
- Sticky sidebar (`sticky top-0`, `lg:sticky lg:top-20`)
- Backdrop blur + semi-transparent background on mobile: `backdrop-blur-md bg-opacity-50`
- Active state: filled `bg-neutral-100 dark:bg-neutral-800 rounded-md` pill behind the label
- Inactive state: `text-neutral-500`, transitions to `text-neutral-800 dark:text-neutral-200` on hover
- Active label is `font-bold`; a ghost bold span reserves width to prevent layout shift

### Links (Prose)
- Underline: `decoration-neutral-400 dark:decoration-neutral-600`, offset `underline-offset-2`, thickness `decoration-[0.1em]`
- Transition: `transition-all`
- Inline text links (about/bio): `text-gray-400 dark:text-gray-500` → hover `text-neutral-700 dark:text-neutral-200`

### Profile image
- `rounded-full grayscale` — circular, desaturated. Maintains the monochromatic palette.

### Code blocks
- Code title bar: always dark (`bg-[#1c1c1c]`, `text-neutral-200`), `font-mono text-xs`
- Dual-theme Shiki: `--shiki-light` / `--shiki-light-bg` in light mode; `--shiki-dark` / `--shiki-dark-bg` in dark mode
- No scrollbar on `<pre>` (hidden via CSS)

### Theme toggle
- Icon-only (`w-5 h-5` SVG sun/moon)
- `text-neutral-500` → hover `text-neutral-800 dark:text-neutral-200`

---

## 6. Iconography

All icons are inline SVG, `stroke="currentColor"`, `strokeWidth={2}`, `strokeLinecap="round"`, `strokeLinejoin="round"`, sized `w-5 h-5`. No icon library dependency — icons are hand-authored components in `components/icons.tsx` and inline in `components/sidebar.tsx`.

**Rules:**
- Stroke-only, no fills
- 2px stroke weight
- 24×24 viewBox
- Size via `w-5 h-5` (20px) for UI, scale up only when used as hero elements

---

## 7. Motion

- All interactive elements use `transition-all` or `transition-colors` — no custom durations unless specified
- Nav active pill: `transition-all duration-300`
- No decorative animations. Motion is purely functional (state feedback on hover/focus)

---

## 8. Photography

- Profile photo: circular crop, grayscale filter
- All images should feel considered and uncluttered
- Prefer monochromatic or low-saturation treatment to stay within the near-achromatic palette

---

## 9. Do / Don't

| Do | Don't |
|----|-------|
| Use Kaisei Tokumin for display headings only | Set body copy in Kaisei Tokumin |
| Keep the palette near-monochromatic | Add bright accent colours to UI chrome |
| Write CTAs in lowercase | Write nav items in Title Case or ALL CAPS |
| Use `transition-all` on interactive elements | Add keyframe animations to static content |
| Keep the selection highlight blue (`#47a3f3`) | Change selection colour per section |
| Use grayscale treatment for photos | Use heavily edited or colourful hero images |
| Lean on `neutral-*` scale for greys | Invent custom hex values for grey tones |
