# Ready-to-Paste Distribution Posts

Copy-paste these. Replace `[YOUR-LINK]` with your live page URL (after deploying via DEPLOYMENT.md). Post in this order — Reddit first (while it's morning IST and US is asleep, your post climbs overnight there).

---

## 1. Reddit — r/AskElectronics or r/electronics

**Title:** I made a free inverter battery backup calculator after getting tired of showroom promises — would love feedback

**Body:**

> Every inverter shop in India quotes backup time using the battery's full rated capacity, which is a lie — you can't drain a tubular battery below ~80% without killing it in a year, and the inverter itself wastes ~15% converting to AC.
>
> So I built a free calculator that gives the real number: you enter battery Ah/voltage, your load in watts, battery chemistry, and inverter efficiency. It also tells you what that translates to in actual appliances (fans, bulbs, TV).
>
> While I was at it I added a solar panel sizing calculator too, since both questions get asked here constantly.
>
> It's 100% free, no signup, runs entirely in the browser: [YOUR-LINK]
>
> What would make it more useful? Any formula assumptions I got wrong? (I used DoD 0.8 for lead-acid, 0.9 for lithium, and let users adjust efficiency 50–98%.)

*Tip: reply to every comment within the first 2 hours. Reddit rewards engagement.*

---

## 2. Reddit — r/arduino (different angle, post 2 days later)

**Title:** Made a free LED resistor calculator that suggests the actual E12 standard value + power rating, not just the raw math

**Body:**

> Most online LED calculators give you "335Ω" and leave you to figure out that you actually need a 390Ω ¼W resistor. Mine rounds to the nearest standard E12 value and warns you when you need 0.5W+.
>
> Also handles LED series chains and tells you when your supply voltage can't handle the chain (with fixes).
>
> Free, no ads between you and the answer: [YOUR-LINK]
>
> Roast it — what's missing?

---

## 3. Quora — answer template for "How do I calculate LED resistor?" / "How long will my inverter last?" questions

> [Answer the question properly FIRST, with the actual formula and a worked example. Then at the end:]
>
> I got tired of doing this by hand so I built a free calculator that does it instantly — it also rounds to the nearest standard resistor value and warns about power ratings: [YOUR-LINK]
>
> *(Why this works: Quora answers rank on Google too, so each good answer = long-term traffic funnel. Search Quora for these questions weekly and answer 2-3.)*

**Search these exact Quora queries and answer them:**
- "how to calculate led resistor"
- "how long will 150ah battery last on inverter"
- "how many solar panels do I need India"
- "which appliances consume most electricity India"

---

## 4. Facebook groups — "Arduino Projects India" / "Electronics Projects for Students" / "DIY Electronics India"

**Post:**

> Built something free for the group 🔧
>
> A calculator page for electronics and DIY power projects:
> • Inverter battery backup time (the REAL number, not showroom maths)
> • Solar panel sizing for Indian sun hours + PM Surya Ghar subsidy info
> • LED resistor with standard values (not useless raw numbers)
> • Appliance electricity cost in ₹/month
> • Battery life (the truth about power bank mAh)
> • Component checklist generator for Arduino/ESP32/Raspberry Pi/solar projects
>
> 100% free, no signup, works on phone: [YOUR-LINK]
>
> Moderators — hope this is OK, it's a free resource not a promo page. If not allowed, please delete.

*Tip: post in 1 group per day, not all at once (spam filters).*

---

## 5. WhatsApp / Telegram

**Message template:**

> Made something useful 🔧 free calculators for electronics & power projects — inverter backup time, solar panel sizing, LED resistor, electricity cost, project checklists. No signup, works on phone:
> [YOUR-LINK]
>
> Forward to anyone with an inverter/solar project 😄

**Telegram channels to try:** search "Arduino India", "Electronics India", "ESP32 India" — ask admin politely before posting.

---

## 6. Twitter/X

**Post:**

> Indian homes lose power for hours and nobody knows how long their inverter will actually last (spoiler: not what the showroom said).
>
> I built a free calculator for the real number + solar panel sizing + 4 more DIY electronics tools:
>
> [YOUR-LINK]
>
> #Arduino #electronics #solar #DIYIndia

**Hashtag-only reach is weak on X — the real play is replying to tweets** where people ask "why is my inverter dying so fast" or "how many solar panels do I need" — search those phrases weekly.

---

## 7. Friends & family

Send personally, one at a time (not a group blast):

> Hey — I built a free tool, can you try it for 2 min and tell me the ONE thing that confused you? [YOUR-LINK]
> (especially try the inverter backup calculator — that's the newest)

*Their confusion = your UX bug list. Fix those before heavy promotion.*

---

## 8. YouTube community post (if you have any channel)

**Poll + link:**

> Poll: During a power cut, how long does YOUR inverter actually last?
> 🟢 4+ hours 🟡 1–4 hours 🔴 Under an hour
>
> I built a free calculator that predicts it from your battery + load — link in comments.

---

# Weekly promotion cadence (after day 1)

| Day | Action | Time |
|---|---|---|
| Mon | 1 Reddit post (rotate subreddits) | 15 min |
| Tue | 2 Quora answers | 20 min |
| Wed | 1 Facebook group post | 10 min |
| Thu | 1 Quora answer + reply to all comments everywhere | 20 min |
| Fri | 1 Reddit post + WhatsApp forward to one new group | 20 min |
| Sat | Write 1 blog post targeting a keyword from DEPLOYMENT.md | 30 min |
| Sun | Rest. Check Search Console for what's ranking. | 10 min |

**Rule: never post the same link text twice in the same channel.** Vary the hook (lead with inverter, then LED, then solar, then cost calculator) so you don't look like a spam bot.
