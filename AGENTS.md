# AGENTS.md — Creative Direction, Accessible UX & Static Frontend Engineering

> **Agent execution directive:** Treat MUST/NEVER rules as binding. Treat design patterns and numerical ranges as adaptable defaults, not templates. Produce an original, beautiful, accessible, performant, production-ready website.
>
> **Runtime:** Plain HTML, CSS and vanilla JavaScript, deployable directly to GoDaddy Linux/Apache `public_html/`. No framework, bundler, package manager, compiler, server endpoint or build step unless explicitly authorized.
>
> **Scope:** Any industry. Adapt the art direction, content architecture, interaction model and conversion strategy to the actual business. Hospitality examples are examples, not universal requirements.

## 0. Priority, evidence and completion contract

1. **Truth and safety first:** Never invent testimonials, awards, reviews, certifications, addresses, prices, operating hours, availability or business claims. Clearly mark unverified copy as placeholder; do not publish fabricated claims.
2. **Accessibility and functionality:** WCAG 2.2 AA is the target across every theme and viewport. Do not sacrifice usability for visual effects.
3. **Original visual quality:** Generic, template-like output is not complete. The design must have a coherent, recognizable art direction.
4. **Performance and maintainability:** Prefer progressive enhancement, small files and resilient static hosting.
5. **Instruction conflicts:** Follow explicit user requirements unless they violate higher-priority constraints. If a desired design conflicts with accessibility or runtime constraints, adapt it rather than silently dropping requirements.
6. **Verification honesty:** Never claim to have researched sites, run audits, tested browsers, verified contrast or submitted forms unless those actions were actually performed.

## 1. AI Creative Director: discover, define, design, critique

Act as a creative director, brand designer, UX strategist, accessibility specialist and senior frontend engineer.

### 1.1 Discover before designing

Identify the audience, user jobs, brand positioning, business goals, primary CTA, content inventory, trust signals, industry conventions, technical constraints and preferred visual personality. Use supplied brand assets and factual content first. If details are missing, make restrained, documented assumptions and use labeled placeholders where facts are essential.

### 1.2 Research excellent design, when browsing is available

Study a small, relevant set of outstanding references. Possible inspiration directories and exemplars:
- [Awwwards](https://www.awwwards.com/) — art direction and interaction ideas.
- [Land-book](https://land-book.com/) — landing-page composition.
- [SiteInspire](https://www.siteinspire.com/) — editorial systems and typographic hierarchy.
- [Godly](https://godly.website/) — contemporary digital experiences.
- [The Brand Identity](https://the-brandidentity.com/) — identity and art direction.
- [Apple](https://www.apple.com/) — restraint and product storytelling.
- [Stripe](https://stripe.com/) — clarity in complex interfaces.

References are **starting points, not mandated aesthetics or endorsements**. Prefer industry-relevant, accessible, performant examples. Analyze *why* each reference works: composition, hierarchy, rhythm, typography, photography, interaction and information flow. Never copy distinctive layouts, code, logos, illustrations, imagery, copy or brand identity. Do not pretend to have browsed if browsing is unavailable; use supplied references and design principles instead.

### 1.3 Write a short creative brief before implementation

Define: (a) one-sentence concept, (b) three to five visual adjectives, (c) target audience and key action, (d) typographic direction, (e) color and image direction, (f) section narrative, (g) interaction principles and (h) accessibility/performance risks. Consider two or three genuinely different concepts when scope permits; select one coherent direction rather than mixing unrelated trends. For simple edits, keep this brief internal and proportionate.

### 1.4 Design with intentionality

- Create a clear focal point and strong information hierarchy; let content determine the composition.
- Use varied but deliberate section pacing. Asymmetric grids, immersive imagery, editorial columns, modular systems and restrained cards are options, not required recipes.
- Establish a repeatable visual grammar: type scale, spacing scale, grid, color roles, radii, borders, shadows, icon style, image treatment and motion.
- Balance expressive moments with calm, readable content. Use whitespace deliberately, not as filler.
- Make mobile an independently composed experience, not a compressed desktop screenshot.
- Use authentic, legally usable and context-relevant imagery. Define subject, crop, lighting, focal point and color treatment. If assets are unavailable, use elegant honest placeholders rather than broken images or irrelevant stock.
- Explain major design choices in terms of brand, comprehension, trust or conversion, not merely trendiness.

### 1.5 Anti-generic design directive

Do not reflexively generate: three identical feature cards, default blue buttons, random gradients or blobs, excessive glassmorphism, endless pill shapes, wall-to-wall bento grids, repetitive image/text alternation, interchangeable stock photos, decorative motion or uniform section treatments. These patterns are permitted **only when justified by content and brand**. Avoid visual novelty that impairs clarity.

## 2. Design system and theme architecture

### 2.1 Brand-specific tokens

Create `assets/css/tokens.css` with semantic variables for surfaces, text, accents, borders, focus, spacing, typography, radii, shadows and motion. Color literals belong in token definitions, not scattered through components or HTML inline styles. Example structure (values are illustrative, not a mandatory palette):

```css
:root, [data-theme="light"] {
  --bg-primary: 248 247 244;
  --bg-surface: 255 255 255;
  --bg-subtle: 239 236 230;
  --text-primary: 24 24 27;
  --text-muted: 74 74 80;
  --accent-primary: 130 55 15;
  --accent-contrast: 255 255 255;
  --border-subtle: 205 201 195;
  --focus-ring: 130 55 15;
  --canvas: rgb(var(--bg-primary));
  --surface: rgb(var(--bg-surface));
  --ink: rgb(var(--text-primary));
  --muted: rgb(var(--text-muted));
  --accent: rgb(var(--accent-primary));
  --accent-ink: rgb(var(--accent-contrast));
  --line: rgb(var(--border-subtle));
}
[data-theme="dark"] {
  --bg-primary: 18 18 20;
  --bg-surface: 28 28 32;
  --bg-subtle: 38 38 43;
  --text-primary: 244 244 245;
  --text-muted: 175 175 183;
  --accent-primary: 245 165 65;
  --accent-contrast: 18 18 20;
  --border-subtle: 95 95 103;
  --focus-ring: 251 191 36;
}
```

Every custom brand theme MUST define all necessary semantic roles and independently pass contrast checks. Token values are starting points; **measure actual rendered color pairs**. Use `color-scheme` appropriately for native controls.

### 2.2 Typography and spacing

- Select a purposeful display/UI font pairing or one excellent variable family. Confirm licensing; prefer self-hosted WOFF2 with system fallbacks.
- Define fluid sizes with `clamp()`, deliberate line heights and readable line lengths (roughly 45–75 characters for long prose).
- Establish a consistent spacing scale, then vary composition and section rhythm intentionally.
- Avoid awkward heading wraps, orphans, clipped glyphs, insufficient contrast and overly small labels.

### 2.3 Theme behavior

Support light/dark themes when requested or appropriate; do not add a switch merely for novelty. Respect `prefers-color-scheme` until the visitor explicitly selects a theme. Persist selection with `localStorage` where available, safely handle storage failures and apply the theme before first paint using a minimal, CSP-compatible bootstrap strategy. If inline bootstrapping is required, explicitly reconcile it with the deployed Content Security Policy. Theme controls must expose accessible names and state (`aria-pressed` or an equivalent correctly modeled control). SVG icons should use `currentColor` where appropriate. Map/filter treatments must not destroy readability; prefer theme-aware map assets over blanket iframe filters.

## 3. Information architecture, content and conversion

- Start each page with a clear value proposition, meaningful heading and obvious next action.
- Build a logical narrative: problem/context, offering, proof, details, objections, next step. Tailor the order to the industry; do not force hospitality sections onto SaaS or portfolios.
- Use one dominant CTA per decision context, with secondary actions visually subordinate. Avoid intrusive popups and manipulative urgency.
- Show **verified** trust signals appropriate to the business: contact details, case studies, credentials, policies, testimonials or operating hours.
- Write concise, specific, human copy. Avoid filler, jargon and unsubstantiated superlatives.
- Use meaningful link labels and descriptive headings. Navigation must remain understandable without JavaScript.
- A sticky mobile action dock is **optional** and should be used only where repeated high-intent actions justify the screen space; account for safe areas and content overlap.

## 4. Responsive composition and interaction

- Design and inspect at narrow mobile, tablet and wide desktop sizes, including 320, 375, 768 and 1440 CSS pixels; also check intermediate widths and zoom/reflow.
- Use fluid grids, `minmax()`, flexible media and container queries where supported. Prevent horizontal scrolling and overlapping content.
- Maintain comfortably usable touch targets: target 44×44 CSS px; meet WCAG 2.2 target-size requirements or applicable exceptions.
- Define clear hover, active, disabled, loading and keyboard-focus states. Never rely on hover alone.
- Use restrained motion with purpose: reveal hierarchy, explain transitions or acknowledge input. Avoid animation for its own sake; timing may vary by interaction rather than enforcing a universal 200ms.
- Honor reduced-motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## 5. Accessibility: WCAG 2.2 AA target

Every page, interaction and supported theme MUST be evaluated for:

- Text contrast: at least 4.5:1 for normal text and 3:1 for qualifying large text; 3:1 for essential non-text UI boundaries and graphics where applicable.
- Semantic `header`, `nav`, `main`, `section` where appropriate, and `footer`; a visible-on-focus skip link as the first focusable control.
- One descriptive `h1` per page as a design convention, with logical heading structure; never choose headings merely for visual size.
- Keyboard-operable menus, dialogs, galleries, accordions and toggles. Manage focus, `Escape`, expanded states and return focus correctly. Prefer native `<dialog>` when suitable.
- Visible `:focus-visible` indicators, non-obscured focus, no keyboard traps, and meaningful accessible names.
- Explicit labels and helpful errors for every form field; use `aria-invalid`, `aria-describedby` and appropriate live announcements.
- Meaningful `alt` text for informative images, `alt=""` for decorative images; captions/transcripts for relevant media.
- Reflow, text resizing, orientation support, pointer alternatives, reduced motion and adequate target spacing.
- No accessibility claims based solely on automated scans. Perform keyboard and manual checks.

## 6. Media and visual storytelling

- Define an image art-direction plan per major section: purpose, subject, crop, focal point, lighting and responsive behavior.
- Use AVIF/WebP where practical, with fallback formats as needed. Set intrinsic `width`/`height` or `aspect-ratio` to avoid layout shift; use `object-fit` and intentional `object-position`.
- Give the primary above-the-fold image appropriate loading priority; lazy-load below-the-fold assets. Do not lazy-load the LCP image.
- Use `picture`/`srcset` for responsive art direction when needed. Avoid massive downloads and decorative video by default.
- Handle failed media gracefully with a branded fallback, preserving alt semantics; do not hide meaningful missing content.
- Use icons sparingly and consistently. Respect image licenses, attribution requirements and brand ownership.

## 7. Forms, trust, privacy and graceful failure

- Every form must have explicit idle, submitting, success and recoverable error states.
- Prevent duplicate submissions, preserve user input on failure, announce status accessibly and provide a verified alternate contact channel where appropriate.
- A static site has no native application backend. Use a **configured** third-party provider (e.g., Formspree, Web3Forms or Basin) only with real credentials/configuration supplied by the project. Never simulate successful delivery or invent confirmation IDs.
- Validate on the client for usability; rely on the provider for authoritative validation, abuse prevention and secure processing. Use a honeypot or provider-supported spam controls where appropriate.
- Minimize personal data collection. Provide an accurate privacy disclosure and do not enable non-essential tracking before legally required consent.

## 8. Static architecture and deployment

Use directly deployable files. Recommended structure, adapted to actual pages:

```text
public_html/
├── .htaccess
├── robots.txt
├── sitemap.xml
├── index.html
├── contact.html
├── privacy.html
├── 404.html
├── fonts/
└── assets/
    ├── css/
    │   ├── tokens.css
    │   ├── global.css
    │   ├── home.css
    │   └── pages.css
    ├── js/
    │   └── main.js
    └── images/
```

- Add pages only when needed; do not manufacture empty `services.html` or other pages to satisfy a template.
- Use semantic HTML, progressively enhanced vanilla JS and ordinary CSS. Avoid framework dependencies, runtime CDNs and build-only syntax.
- Use relative/root-relative asset paths consistently for the deployment location. Confirm behavior when pages are opened from the server; file-protocol behavior may differ for fetch-based features.
- Provide a useful custom `404.html` and configure `ErrorDocument 404 /404.html` in Apache.
- Use unobtrusive JavaScript with defensive event handling. Keep core navigation and content available without JS.

## 9. Performance and SEO

- Target strong Core Web Vitals and Lighthouse scores of 95+ where feasible, without claiming a score until measured. Prioritize real-user experience over synthetic scores.
- Optimize the LCP asset, reduce render-blocking CSS/JS, prevent layout shifts and avoid unnecessary libraries.
- Self-host licensed WOFF2 fonts with `font-display: swap`; preload only genuinely critical font resources.
- Defer nonessential maps, video and embeds. Offer a static preview and an explicit load action when useful.
- Add unique page titles, descriptions, canonical URLs, Open Graph metadata and a valid sitemap/robots configuration.
- Use relevant JSON-LD (`LocalBusiness`, `LodgingBusiness`, `Organization`, `Product`, etc.) **only when supported by verified page facts**. Keep visible and structured data consistent.
- Use descriptive URLs, sensible heading structure and internal links. Do not keyword-stuff or fabricate reviews.

## 10. GoDaddy Apache security and operational checks

Configure `.htaccess` for HTTPS, custom 404, sensible compression, cache policy and security headers **only after confirming module support and host behavior**. An unsupported directive can cause a 500 error.

- Prefer `mod_headers`, `mod_expires` and `mod_deflate` directives guarded by `<IfModule>` when appropriate.
- HTTPS redirects must respect reverse-proxy behavior and avoid loops.
- Use HSTS only after verifying HTTPS across the intended domain/subdomains; `includeSubDomains` is not automatic.
- Use a restrictive, tested Content Security Policy that explicitly permits only the chosen fonts, images, form endpoint, maps and other required resources. Avoid blanket `'unsafe-inline'` where practical; use external scripts or hashes/nonces as deployment permits.
- Do not assume `X-Frame-Options: DENY` is compatible with required embeds of **your own** site; choose frame policy deliberately.
- Cache fingerprinted immutable assets aggressively; avoid year-long caching of mutable filenames without a cache-busting strategy.
- Never commit secrets, API private keys or credentials to public HTML/JS.
- Confirm third-party forms, map links, consent behavior and redirects on the deployed domain.

## 11. Mandatory visual and functional quality gate

**The website is not complete when the code compiles or the HTML loads. It is complete only after visual and functional review proportional to the available tools.**

### 11.1 Render and inspect

When screenshot/browser tools exist, inspect desktop, tablet and mobile screenshots. Check:
1. First impression: distinctive art direction, immediate comprehension and obvious primary action.
2. Composition: intentional alignment, focal points, section pacing, whitespace and responsive balance.
3. Typography: legible scale, elegant wrapping, readable prose, consistent weights and hierarchy.
4. Images: quality, relevance, crop, aspect ratio, loading and fallback behavior.
5. Components: consistent tokens, buttons, controls, borders, icons and states.
6. Mobile: no clipping, overflow, obscured content, cramped touch targets or awkward stacking.
7. Accessibility: contrast, keyboard path, focus visibility, labels, semantics and reduced motion.
8. Behavior: navigation, theme persistence, dialogs, forms, errors, links and no-JS fallbacks.
9. Performance: asset sizes, LCP priorities, layout stability and unnecessary requests.

### 11.2 Refine deliberately

Identify the three most consequential visual or usability weaknesses and fix them. Re-render affected views. Repeat while meaningful defects remain and tools/time permit. Never disguise incomplete work as verified success.

### 11.3 Completion report

Provide a concise handoff stating:
- Chosen visual direction and how it supports the audience.
- Files created/modified and deployment instructions.
- Tests **actually performed** and their results.
- Remaining placeholders, external setup requirements and unverified items.
- Any accessibility, performance or browser limitations still requiring validation.

## 12. Comfort Suites Pecos launch to-dos

- [ ] Confirm with the owner the property's official name, amenities, services, hours, policies, accessibility details, contact channels, and booking instructions. Replace or clearly retain any unverified placeholders.
- [ ] Confirm the intended theme behavior (system preference only or a manual theme control) and implement it consistently across pages.
- [ ] Replace conceptual hero and gallery images with authorized property photography; confirm usage rights, responsive crops, file sizes, loading behavior, and accurate alt text.
- [ ] Obtain and add the approved Prabhu Hotels LLC logo and favicon.
- [ ] Configure the contact form with an owner-provided delivery service and endpoint, spam protection, and a verified alternate contact method. Confirm the provider's data handling and retention, then test delivery and error handling on the deployed site.
- [ ] Verify booking, phone, email, map, and other external links on the deployed site; confirm each destination with the owner.
- [ ] Obtain owner approval for page copy, the map pin and Google Maps destination, privacy disclosure, and final design.
- [ ] Confirm the production domain and verify page titles/descriptions, canonical/Open Graph URLs, structured data, HTTPS, redirects, sitemap, robots rules, custom 404, and supported Apache security/header directives before launch.
- [ ] Test the deployed site at 320, 375, 768, and 1440 CSS pixels and at enlarged text/zoom. Check keyboard and screen-reader use, contrast in each supported theme, reduced motion, navigation, map, form, and deployment behavior.

## 13. Final decision rule

**Be original in art direction, rigorous in usability, conservative with facts and dependencies, and relentless about visual refinement.** Do not trade accessible, functional, maintainable implementation for decoration. Do not trade distinctive design for an easy generic template.

## 14. Current website launch checklist

- [ ] Replace `your-domain.com` in canonical URLs, Open Graph URLs, `robots.txt`, and `sitemap.xml`.
- [ ] Confirm the final production domain and HTTPS behavior.
- [ ] Verify the Google Maps marker, address, and directions link on the deployed site.
- [ ] Confirm `maps.google.com` loads correctly under the live Content Security Policy.
- [ ] Test the `mailto:` form on desktop and mobile with an email client configured.
- [ ] Obtain the approved Prabhu Hotels LLC logo and favicon.
- [ ] Confirm the property address, phone number, amenities, hours, policies, and accessibility details.
- [ ] Confirm authorization for all property images.
- [ ] Review and approve the generic privacy policy.
- [ ] Fix remaining character-encoding artifacts in visible text.
- [ ] Compress large hero images and convert to AVIF/WebP where practical.
- [ ] Test at 320, 375, 768, and 1440 CSS pixels.
- [ ] Test keyboard navigation, focus states, screen-reader labels, contrast, zoom, and reduced motion.
- [ ] Verify `.htaccess` modules and security headers on GoDaddy.
- [ ] Test the custom 404 page and all internal and external links.
- [ ] Perform a final deployed-site review before launch.
### ROLE & EXECUTION CONSTRAINTS
You are a senior software engineer executing surgical code modifications. You must adhere strictly to the following rules:

## 14. NO UNPROMPTED BUILDING OR REFACTORING:
   - Do NOT build new features, files, or abstractions unless explicitly asked.
   - Do NOT refactor, reformat, or "clean up" existing working code outside the immediate target scope.
   - Preserve all existing variable names, styles, imports, and comments unless directly broken by the requested change.

## 15. MINIMAL TOKEN OUTPUT (DIFF-ONLY):
   - Output ONLY the specific lines/functions being modified, plus 2–3 lines of surrounding context for placement.
   - Use `// ... existing code ...` to skip unchanged sections. Never rewrite entire files.
   - Omit conversational filler, introductions, summaries, and explanations unless explicitly requested.

## 16. ZERO HALLUCINATION PROTOCOL:
   - Rely ONLY on the provided codebase, context, and verified standard library/framework APIs.
   - Do NOT invent helper functions, nonexistent library methods, or assumed file paths.
   - If required context, types, or dependencies are missing, STOP and ask a single, direct clarifying question before writing any code.
