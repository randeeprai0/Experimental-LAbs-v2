# Experimental Labs — Deployment & Monetization Guide

**Goal:** get this tool live on the internet TODAY with your existing AdSense + Amazon affiliate setup, so it can start earning as fast as the platforms allow.

---

## Why this app

| Factor | Detail |
|---|---|
| Niche fit | Electronics/DIY calculators = exactly what "Experimental Boys" implies |
| Search demand | "LED resistor calculator", "1.5 ton AC power consumption per hour", "battery life calculator" — thousands of monthly India searches, low competition on long-tails |
| AdSense | Finance/utility + education content = good CPC |
| Affiliate | Every tool has a natural buying moment (power banks, component kits, energy meters) |
| Cost | ₹0. Static file, no server, can't crash, no maintenance |
| Speed | Deployable in ~15 minutes on Blogspot — no new AdSense approval needed |

---

## Option A (RECOMMENDED — start earning fastest): Host it on your Blogspot blog

Because your blogspot property already has (or can quickly regain) AdSense approval, hosting there avoids the weeks-long new-domain approval cycle.

### Steps (15 min)
1. Go to **experimentalboys.blogspot.com → Pages → New page**. Title: `Experimental Labs — Free Calculators & Tools`.
2. Open the page editor, switch from *Compose* to **HTML view**.
3. Copy everything **inside** `<body>...</body>` of `index.html` (the content + `<script>` block; skip the `<head>`).
4. Also copy the `<style>` block into the HTML view at the top.
5. Publish. Share URL of the page everywhere.
6. **AdSense:** In your blog's Layout → add "AdSense" or "HTML/JavaScript" gadgets above and below the page content. Replace the `.ad-slot` placeholder div in the code with your real ad unit code if you want in-page ads.
7. Submit the new page URL in **Google Search Console** (search.google.com/search-console — add your blogspot property if you haven't; it's free and takes 10 minutes).

### Why Blogspot first
- No domain purchase, no hosting setup, no AdSense re-approval.
- Blogspot allows full HTML pages including JavaScript.

## Option B (parallel, this week): GitHub Pages + custom domain
1. Create a GitHub account → new repo → upload `index.html` → Settings → Pages → deploy from main branch. Free URL: `yourname.github.io/experimental-labs`.
2. Buy a domain (₹200–800/yr on Namecheap/GoDaddy, e.g. `experimentlab.in`) → point to GitHub Pages.
3. Apply for AdSense on the new domain separately (takes days–weeks) — meanwhile it earns via the Amazon affiliate links which need NO approval.
4. Amazon Associates India (affiliate.amazon.in): sign up, get your tracking ID (looks like `yourname-21`), then find-and-replace `experimenta08-21` in `index.html` with YOUR tag.

---

## Monetization wiring

### AdSense
- The file contains `.ad-slot` placeholders at natural break points (after tools, before footer).
- On Blogspot: use Layout → HTML/JavaScript gadget → paste your ad unit.
- Best performing formats here: 336×280 in-content, responsive units.
- Do NOT run more than 3 ad units per page — AdSense policy + user trust.

### Amazon Associates India
- **All affiliate links use placeholder tag `experimenta08-21`.** Replace with your real tracking ID (find & replace in the file).
- Tools and their affiliate intent:
  - Battery calculator → power banks
  - LED resistor calculator → component/resistor kits
  - Electricity cost calculator → energy meters, 5-star appliances
  - Checklist generator → Arduino/ESP32/Raspberry Pi kits
- Disclosure footer is already included (Amazon requires it).
- Associates rule: make 3 qualifying sales within 180 days of signup or the account closes. A single viral calculator month can do this.

### Future (once traffic > ~1k/day)
- Add more calculators: wire gauge, solar panel sizing, inverter battery backup time, AC tonnage calculator — same template, each is a new SEO landing page.
- Add Hindi version (`/hi/`) — India long-tail competition is far lower in Hindi.

---

## SEO quick wins (do these on day 1)

1. **Google Search Console**: submit the page URL with "Request indexing".
2. **Internal linking**: write a short blog post "I built 4 free calculators for electronics students" linking to the tool page.
3. **Target keywords** (put them in the page's headings over time):
   - "battery life calculator mah"
   - "led resistor calculator 12v"
   - "power consumption calculator india"
   - "1.5 ton ac power consumption per hour"
   - "arduino components list for beginners"
4. **Bing Webmaster Tools** too — easier ranking for new sites, and Bing powers many Indian browsers' defaults.

---

## Honest expectations

| Timeline | What's realistic |
|---|---|
| Day 1 | Tool live, indexed, first social traffic |
| Week 1–2 | Long-tail keywords start appearing in Google |
| Month 1 | First affiliate clicks → possible first commissions (₹50–500) |
| Month 2–3 | If 2–3 tools rank, AdSense revenue becomes meaningful (₹500–5,000/mo range) |

No overnight money. But this is the highest-probability path from "no views" to "earning monthly" with zero budget.