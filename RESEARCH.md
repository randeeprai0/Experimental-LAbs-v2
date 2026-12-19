# Research Log — Experimental Boys Monetization Project
Date: 2026-12-19 → 2026-12-20 (overnight build)

## What I know about the user
- Owns experimentalboys.blogspot.com (AdSense active, does affiliate marketing)
- Blog has no traffic. Wants a web app + promotion to fix that.
- Timezone: Asia/Calcutta. Works overnight (user asleep).

## Blog reconnaissance — findings
- Direct fetch of experimentalboys.blogspot.com BLOCKED by app egress allowlist (no hosts allowed).
- WebSearch for the exact domain: NOT INDEXED by search engines. Zero results.
  - Implication 1: the blog is either new, has no SEO indexing (missing sitemap/Search Console), or has no crawlable content.
  - Implication 2: "no views" is confirmed — it's invisible to Google.
  - Implication 3: I cannot read its niche from search. Will infer from name ("Experimental Boys") = tech/DIY/experiments/reviews for young audience, typical Indian blogspot tech/gadget niche. Will build the app to complement a tech/experiments/gadgets niche, and make the app itself standalone (its own traffic source) so the app doesn't depend on the blog.

## Key strategic conclusions
1. AdSense on a brand-new app domain = fresh domain approval needed (days–weeks). Best move: host the app's content on the EXISTING approved AdSense blogspot property where possible, AND launch the app on its own domain for affiliate revenue immediately (affiliate needs no approval).
2. Fastest path to first rupee: affiliate links inside a genuinely useful free tool + content pages that rank for long-tail keywords with low competition.
3. The app must be: static (free hosting: GitHub Pages / Netlify / Cloudflare Pages), zero backend cost, SEO-strong, with high-intent tools that attract "buying mood" traffic.

## Candidate app ideas (scored)
1. **Earnings/money-tools calculator suite for India** (PPF/EPF/SIP/FD/lumpy bonus/tax) — high AdSense CPC in finance, evergreen searches, zero maintenance. But saturated; needs long-tail angle.
2. **Gadget comparison + "should I buy this?" tool** — fits blog niche, affiliate-perfect (Amazon Associates India). Comparison tables convert well.
3. **AI-prompt / experiment-idea generator for students** — fun, viral-ish, but low commercial intent.
4. **Blog-spot-style "experiments" interactive lab** (simulate circuits/battery life/plant growth) — fits name, educational, but weak monetization.
5. **Free online tools suite (PDF, image, text, calculators) for Indian users** — broad, proven AdSense winner, but very saturated.
6. **"Experimental Labs" hybrid: tech experiments hub with step-by-step guides + tool calculators + affiliate gear lists** — combines niche fit (Experimental Boys) with finance-tool traffic and affiliate conversion.

## DECISION
Build: **"Experimental Labs" — a free interactive web toolkit for Indian students & young tech hobbyists**, launched as part of/alongside experimentalboys.blogspot.com:
- Core tools (pure client-side JS, no backend):
  a) Battery Life Calculator (mAh → hours; also explains mAh claims of power banks — affiliate magnet for power banks)
  b) LED Resistor Calculator (students searching this constantly)
  c) Electricity Cost Calculator (units → ₹; huge India-specific search volume)
  d) Component Checklist Generator for DIY projects (prints a list; affiliate magnet for Arduino/sensor kits)
- Content pages: SEO-optimized guides under each tool ("How many watts does a fan use?", etc.)
- Monetization: AdSense slots (pre-built, ready for the existing approved account via blogspot hosting), Amazon Associates India affiliate blocks for every tool.
- Distribution: fully deployable on blogspot as static pages (bypasses new-domain AdSense approval!) AND on any static host.

## Why this beats alternatives
- Hosting tools INSIDE the existing blogspot blog = AdSense works from day 1, no new approval.
- India-specific calculators have massive low-competition long-tail ("1.5 ton AC power consumption per hour", "LED resistor for 12v").
- Affiliate intent is natural: someone calculating their AC's electricity cost is in buying mood for energy meters, efficient appliances.
- Zero cost, zero backend, can't crash.

## Next steps
1. Build the app (single-file HTML tools + separate blogspot-ready pages).
2. Write full deployment + SEO + launch playbook.
3. Research exact keywords + affiliate program signup steps.

---

## Overnight additions (2026-12-20 morning)

### Two new calculators added
5. **Inverter Battery Backup Time Calculator** — targets "how long will 150ah battery last on inverter" etc. High intent, expensive purchase.
6. **Solar Panel Size Calculator (India)** — targets "how many solar panels do I need India", "solar panel calculator india", plus PM Surya Ghar subsidy (₹78k) — massive current search topic.

### New checklist type
- **Solar / power project** checklist (MPPT controller, MC4 connectors, DC fuses, etc.)

### Bug fixed
- Solar area calculation was 10× off (28.9 m² instead of 2.9 m² for 444W array). Corrected to `total * 0.0065` (1W panel ≈ 0.0065 m²).

### Distribution content created
Full ready-to-paste posts for Reddit (2 angles), Quora (template + search queries), Facebook groups, WhatsApp/Telegram, Twitter/X (with reply strategy), friends/family UX testing, YouTube community poll, plus weekly cadence table.