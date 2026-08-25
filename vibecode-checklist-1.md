# Site Polish Checklist — Avoid & Add

Two lists compiled from the reels: 30 things that make a site look "vibecoded" (avoid), and 20 functional additions (add). Each has what it means and the instruction to give an agent (Claude Code, etc.).

## PART 1 — 30 Things to AVOID

| # | Item | What it means | Instruction to give the agent |
|---|------|----------------|-------------------------------|
| 1 | Harsh gradients | Loud, high-contrast color gradients on backgrounds/buttons | "Don't use gradients on backgrounds or buttons; use flat colors" |
| 2 | Lucide icons | The default icon set every AI tool reaches for | "Don't use Lucide icons; source a distinct icon set or custom SVGs" |
| 3 | Pure white background | `#FFFFFF` everywhere, no warmth | "Use an off-white/tinted background, not pure white" |
| 4 | Rainbow coloring | Multi-color text/gradients (e.g. gradient headline text) | "Avoid rainbow/multi-color gradient text" |
| 5 | Drop shadows | Default `box-shadow` on every card | "Avoid generic drop shadows; use borders or subtle elevation instead" |
| 6 | 3 feature cards in a row | The generic SaaS "3-up" feature grid | "Don't default to a 3-card feature row; vary the layout" |
| 7 | Emojis | Emoji used as icons/bullets in UI copy | "Don't use emojis as icons or bullet points" |
| 8 | Liquid glass | Frosted-glass/glassmorphism panels | "Avoid glassmorphism/frosted-glass effects" |
| 9 | Em dashes | Overuse of "—" in copy | "Avoid em dashes in copy; use periods or commas" |
| 10 | Inter/Geist/Space Grotesk | The three fonts every AI-built site defaults to | "Don't use Inter, Geist, or Space Grotesk; pick a distinct typeface" |
| 11 | Colored left stripe | Thin accent-color bar on the left edge of cards | "Don't add colored left-border stripes to cards" |
| 12 | Fake testimonials | Placeholder quotes with stock names/avatars | "Never generate fake testimonials; leave a placeholder or omit the section" |
| 13 | Bento grids | Trendy mixed-size grid layout | "Avoid bento-grid layouts unless specifically requested" |
| 14 | Terminal window | Fake code/terminal UI as decoration | "Don't add a decorative terminal/code window" |
| 15 | "It's not X, it's Y" | The AI-copywriting cliché phrasing | "Never use 'it's not X, it's Y' phrasing in copy" |
| 16 | Checkmark bullets | Green checkmark icons for every list item | "Don't use checkmark icons as default bullet points" |
| 17 | 3 pricing tiers | Default Basic/Pro/Enterprise pricing layout | "Don't default to a 3-tier pricing table unless asked" |
| 18 | No real product demos | Marketing copy with no actual screenshots/demo | "Include real product screenshots or a live demo, not just claims" |
| 19 | Soft corner radius | Everything rounded at the same soft radius | "Vary or reduce border-radius; don't round every element the same amount" |
| 20 | Purple and black | The default AI-tool color scheme | "Don't default to a purple-and-black color scheme" |
| 21 | No skeleton loaders | Blank screen instead of loading state | "Add skeleton loaders for async content, don't leave blank states" |
| 22 | Radial orbs | Blurred colored circle background decorations | "Avoid radial gradient orb decorations in the background" |
| 23 | Dot grids | Dotted-pattern background texture | "Avoid dot-grid background patterns" |
| 24 | Sparkle icons | ✨ icon used to signal "AI-powered" | "Don't use sparkle icons as a UI motif" |
| 25 | Animated arrows | Bouncing/sliding arrow icons on CTAs | "Avoid animated arrow icons on buttons/links" |
| 26 | No TOS | Missing Terms of Service page | "Include a Terms of Service page" |
| 27 | No privacy policy | Missing Privacy Policy page | "Include a Privacy Policy page" |
| 28 | Hover animations | Generic scale/lift hover effect on every card | "Avoid generic hover-scale animations on all cards" |
| 29 | Neon colors | Bright saturated neon accent colors | "Avoid neon/saturated accent colors" |
| 30 | Basic pastel colors | Generic soft pastel palette (baby blue, mint, etc.) | "Avoid generic pastel color palettes" |

## PART 2 — 20 Things to ADD

| # | Item | What it means | Instruction to give the agent |
|---|------|----------------|-------------------------------|
| 1 | Dark mode toggle | User-switchable light/dark theme | "Add a dark mode toggle with persisted preference" |
| 2 | Simple cookie banner | Minimal cookie-consent notice | "Add a simple, non-intrusive cookie consent banner" |
| 3 | Site search | In-site search functionality | "Add a site search feature" |
| 4 | Back-to-top button | Button to scroll to top on long pages | "Add a 'back to top' button that appears on scroll" |
| 5 | Mobile menus | Proper responsive nav menu | "Ensure a working mobile hamburger/nav menu" |
| 6 | Loading animations | Visual feedback during load | "Add loading animations/spinners for async actions" |
| 7 | Hover states | Meaningful (not generic) hover feedback | "Add intentional hover states on interactive elements" |
| 8 | Scroll progress bar | Bar showing read/scroll progress | "Add a scroll progress indicator" |
| 9 | Copy button | One-click copy for code/text blocks | "Add copy-to-clipboard buttons on code snippets" |
| 10 | Print stylesheet | CSS for clean printing | "Add a print stylesheet for clean printed output" |
| 11 | Sticky headers | Header that stays fixed on scroll | "Make the header sticky on scroll" |
| 12 | Skip to content | Accessibility link to skip nav | "Add a 'skip to content' link for accessibility" |
| 13 | Password visibility toggle | Eye icon to show/hide password | "Add a show/hide toggle on password fields" |
| 14 | UTM tracking | Capture UTM params for marketing links | "Add UTM parameter tracking/capture on incoming links" |
| 15 | Form success state | Clear confirmation after form submit | "Add a clear success state after form submission" |
| 16 | Form error state | Clear inline validation errors | "Add clear inline error states for form validation" |
| 17 | Confirmation modals | Modal confirming destructive/important actions | "Add confirmation modals before destructive actions" |
| 18 | Last updated date | Timestamp showing content freshness | "Show a 'last updated' date on relevant pages" |
| 19 | Expandable FAQ | Accordion-style FAQ section | "Add an expandable/accordion FAQ section" |
| 20 | Floating contact button | Persistent contact/chat button | "Add a floating contact button" |

## PART 3 — 20 Things That Make It "Real" (Launch Checklist)

| # | Item | What it means | Instruction to give the agent |
|---|------|----------------|-------------------------------|
| 1 | Custom 404 page | Branded not-found page instead of default error | "Create a custom 404 page matching the site's design" |
| 2 | CTA above the fold | Primary call-to-action visible without scrolling | "Place the main CTA above the fold on the landing page" |
| 3 | Meta title per page | Unique `<title>` tag on every page | "Set a unique, descriptive meta title for each page" |
| 4 | Meta description per page | Unique meta description on every page | "Write a unique meta description for each page" |
| 5 | Open graph image | Preview image for social/link shares | "Add an Open Graph image for social sharing previews" |
| 6 | Favicon set | Full favicon set (multiple sizes/formats) | "Generate and add a complete favicon set" |
| 7 | robots.txt | File controlling search engine crawling | "Add a robots.txt file with correct crawl rules" |
| 8 | sitemap.xml | XML sitemap for search engines | "Generate a sitemap.xml and reference it in robots.txt" |
| 9 | Alt text on every image | Descriptive alt attributes for accessibility/SEO | "Add descriptive alt text to every image" |
| 10 | Mobile breakpoints | Layout adapts properly across screen sizes | "Implement proper responsive breakpoints for mobile" |
| 11 | Sticky mobile CTA | CTA button pinned on screen while scrolling on mobile | "Add a sticky CTA button on mobile that stays visible while scrolling" |
| 12 | Loading states | Visual feedback while content/data loads | "Add loading states for all async content" |
| 13 | Form error states | Inline validation errors on forms | "Add clear inline error states for form fields" |
| 14 | Thank you page | Dedicated confirmation page after form/purchase | "Add a 'thank you' page after form submission or checkout" |
| 15 | Privacy policy page | Legal page describing data handling | "Add a Privacy Policy page" |
| 16 | Terms page | Legal terms of service page | "Add a Terms of Service page" |
| 17 | Cookie banner | Consent notice for cookies | "Add a cookie consent banner" |
| 18 | Analytics installed | Tracking (e.g. GA4, Plausible) wired up | "Install and wire up an analytics tool" |
| 19 | Real contact address | Actual business address/contact info, not placeholder | "Replace placeholder contact info with a real address/contact details" |
| 20 | Compressed images | Optimized image file sizes for performance | "Compress and optimize all images before deploying" |
