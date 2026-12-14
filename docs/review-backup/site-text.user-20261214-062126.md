# Brightside site text and design review

Edit any text in place. Leave design notes under **Design notes:** (after the `>`).
Don't touch the `<!-- id: ... -->` lines; they tell Claude where each piece lives.

Lines in a **Visual** list are text inside the animation (captions, labels), joined with `|`. A label that repeats on every step only needs editing once.
Stat lines in cards are rewrites of the doc's numbers; if you change one, keep the number and source the same or tell Claude why.
*Sources* lines are generated from the source links, so edit those only to flag a problem.

---

## Hero

![hero](shots/hero.png)

<!-- id: hero -->
- Welcome to the Brightside, we catch the leads you drop.
- Scroll

<!-- id: hero.design -->
**Design notes:**
Make the logo animated with blender, I have the fbx atom although I am not sure I have the .blend, check 65dd9f46-ac57-4906-8024-5e0f618bd6b6 for transcript on hhow atom was made. make the atom start as small as the green radius and then expand, spinning like an atom, and ending at full radius to the static logo which we have now, preserve the pulling in animation, just make it spin after the green circle is formed
> 

---

## Our hypothesis tests

![intro](shots/intro.png)

<!-- id: intro.text -->
- Our hypothesis tests
- Brightside needs validation, so we found data to back it.
- These numbers come from published research and industry data. Each figure is tagged by source type (Gov, Academic, Business or Other) and links to where it came from.

<!-- id: intro.design -->
**Design notes:**
make some red dots like in the hero float around to signify unanswered questions
> 

---

## Problem

<!-- id: problem.header -->
- Test 1
- Problem
- Why do small-home service businesses lose leads, and what are they lacking?

### Step 1 of 6

![problem step 1](shots/problem-step1.png)

**Visual**

<!-- id: problem.step1.visual -->
- 100 calls to home-service businesses

**Card**

<!-- id: problem.step1.card -->
**Home-service businesses miss 48% of their calls.**

Across 70 million calls in 10 industries, 44% went unanswered with only telecom having more missed leads than home services, at 49%.

*Sources: BUSINESS Invoca 2026, via JustCall · BUSINESS Invoca 2026 benchmarks*

<!-- id: problem.step1.design -->
**Design notes:**
make the subtext that is in grey right now in a brighter and slightly larger font and do this for all steps, also remove the x/6 green text, also make background black rather than dark blue
> 

### Step 2 of 6

![problem step 2](shots/problem-step2.png)

**Visual**

<!-- id: problem.step2.visual -->
- 100 missed calls, 48 hours later

**Card**

<!-- id: problem.step2.card -->
**69% of missed business calls get no callback within 48 hours.**

That figure covers more than 16 million calls; 66% of callers hang up when they hit voicemail, and 51% stop after contacting one provider.

*Sources: BUSINESS Quo · BUSINESS Invoca survey, via Stealth Agents*

<!-- id: problem.step2.design -->
**Design notes:**

> 

### Step 3 of 6

![problem step 3](shots/problem-step3.png)

**Visual**

<!-- id: problem.step3.visual -->
- Share of home-service calls unanswered | Weekdays | 18% | Weekends | 41%

**Card**

<!-- id: problem.step3.card -->
**18% of calls go unanswered on weekdays and 41% on weekends.**

Nearly 1 in 8 trades calls (10.7% to 12.1%) happen after business hours or on weekends, and most contractors hang up new calls after 5 p.m.

*Sources: BUSINESS ServiceTitan · BUSINESS ServiceTitan · BUSINESS ServiceTitan*

<!-- id: problem.step3.design -->
**Design notes:**

> 

### Step 4 of 6

![problem step 4](shots/problem-step4.png)

**Visual**

<!-- id: problem.step4.visual -->
- 100 callers who reach a contractor's voicemail

**Card**

<!-- id: problem.step4.card -->
**Fewer than 3% of callers leave a voicemail.**

A missed call is unlikely to ever turn into a lead.

*Sources: OTHER Callingly*

<!-- id: problem.step4.design -->
**Design notes:**

> 

### Step 5 of 6

![problem step 5](shots/problem-step5.png)

**Visual**

<!-- id: problem.step5.visual -->
- Share of small businesses | Have a Google Business Profile | 85% | Keep it up | 35% | Have an active website | 41%

**Card**

<!-- id: problem.step5.card -->
**85% of small businesses have a Google Business Profile, but only 35% keep it up, and only 41% have an active website.**

Customers decide fast: 75% choose a local business in under 30 minutes, and 72% look at three or fewer businesses.

*Sources: BUSINESS BrightLocal SMB Marketing Report 2026*

<!-- id: problem.step5.design -->
**Design notes:**
This data is unlikely to be true, send an agent to double check it or do it yourself, whichever is faster
> 

### Step 6 of 6

![problem step 6](shots/problem-step6.png)

**Visual**

<!-- id: problem.step6.visual -->
- Abandoned calls from Google Local Services Ads | Rang 20+ seconds unanswered | 65.9%

**Card**

<!-- id: problem.step6.card -->
**Missed calls now cost money directly.**

Since October 1, 2026, Google bills Local Services Ads for business-hours calls nobody answers if it hits voicemail.  

*Sources: BUSINESS Google LSA help · BUSINESS Search Engine Land · BUSINESS ServiceTitan*

<!-- id: problem.step6.design -->
**Design notes:**

> 

### Result

<!-- id: problem.result -->
- Result
- Supported.
- Businesses miss close to half their calls, most missed callers never hear back, and the gaps are widest after hours and online. Several of these sources sell tools for this problem, so we read the data as strong but not neutral.

<!-- id: problem.design -->
**Design notes:**

> 

---

## Service

<!-- id: service.header -->
- Test 2
- Service
- Does improving digital presence and accessibility to customers increase leads?

### Step 1 of 9

![service step 1](shots/service-step1.png)

**Visual**

<!-- id: service.step1.visual -->
- Your | business | Asking | AI | Looking for | a website | Hitting | voicemail | Don't want | to call | Don't trust | you yet

**Card**

<!-- id: service.step1.card -->
**Customers reach a business in more ways than a phone call.**

Some ask an AI tool, some look for a website, some hit voicemail, some won't call at all, and some don't trust a business they haven't heard of.

<!-- id: service.step1.design -->
**Design notes:**

> 

### Step 2 of 9

![service step 2](shots/service-step2.png)

**Visual**

<!-- id: service.step2.visual -->
- Your | business | Asking | AI | Looking for | a website | Hitting | voicemail | Don't want | to call | Don't trust | you yet | Brightside

**Card**

<!-- id: service.step2.card -->
**Brightside plugs into the business.**

We review where each client loses leads and set up only what applies to them, then run it so the owner can be as involved as they choose.

<!-- id: service.step2.design -->
**Design notes:**

> 

### Step 3 of 9

![service step 3](shots/service-step3.png)

**Visual**

<!-- id: service.step3.visual -->
- Your | business | Asking | AI | Looking for | a website | Hitting | voicemail | Don't want | to call | Don't trust | you yet | Brightside

**Card**

<!-- id: service.step3.card -->
**Each service ties one group of customers back to the business.**

<!-- id: service.step3.design -->
**Design notes:**

> 

### Step 4 of 9

![service step 4](shots/service-step4.png)

**Visual**

<!-- id: service.step4.visual -->
- Website built for search and AI | Your | business | Asking | AI | Looking for | a website | Hitting | voicemail | Don't want | to call | Don't trust | you yet | Brightside

**Card**

<!-- id: service.step4.card -->
CUSTOMERS ASKING AI

A website built so search engines and AI tools can read it.

**When customers ask AI, it mostly sends them to business websites.**

45% of consumers use ChatGPT or other AI tools for local business recommendations. ChatGPT Search pulls 58% of its local sources from business websites, and 39% of ChatGPT users click through to a business website.

*Sources: BUSINESS BrightLocal Local Consumer Review Survey 2026 · BUSINESS BrightLocal, Uncovering ChatGPT Search Sources · BUSINESS Sagapixel*

<!-- id: service.step4.design -->
**Design notes:**

> 

### Step 5 of 9

![service step 5](shots/service-step5.png)

**Visual**

<!-- id: service.step5.visual -->
- Website and online booking | Your | business | Asking | AI | Looking for | a website | Hitting | voicemail | Don't want | to call | Don't trust | you yet | Brightside

**Card**

<!-- id: service.step5.card -->
CUSTOMERS LOOKING FOR A WEBSITE

A fast local website with online booking.

**84% of consumers searched for a local business in the past 3 months.**

52% started on Google, and 71% used Google at some point. 96% of homeowners expect a user-friendly, professional website, and 80% factor online booking into choosing a pro.

*Sources: BUSINESS BrightLocal · BUSINESS Housecall Pro*

<!-- id: service.step5.design -->
**Design notes:**

> 

### Step 6 of 9

![service step 6](shots/service-step6.png)

**Visual**

<!-- id: service.step6.visual -->
- AI receptionist and text-back | Your | business | Asking | AI | Looking for | a website | Hitting | voicemail | Don't want | to call | Don't trust | you yet | Brightside

**Card**

<!-- id: service.step6.card -->
CUSTOMERS HITTING VOICEMAIL

An AI receptionist for overflow and after-hours calls that hands off to a person, plus an instant text on every missed call.

**At Superior Plumbing in Atlanta, an AI agent on overflow and after-hours calls closed 67%.**

That was 3 points behind human staff. 32.7% of missed callers replied to an automated text, three-quarters within 5 minutes. Callers still prefer people: 4 in 5 would pick a business where a human answers, which is why the AI only takes calls nobody else can.

*Sources: BUSINESS ServiceTitan · OTHER 99 Calls study, via WebTonic · BUSINESS ServiceForge survey, via CMM*

<!-- id: service.step6.design -->
**Design notes:**

> 

### Step 7 of 9

![service step 7](shots/service-step7.png)

**Visual**

<!-- id: service.step7.visual -->
- Online booking and texts | Your | business | Asking | AI | Looking for | a website | Hitting | voicemail | Don't want | to call | Don't trust | you yet | Brightside

**Card**

<!-- id: service.step7.card -->
CUSTOMERS WHO DO NOT WANT TO CALL

Online booking and text follow-ups, alongside the phone.

**41% of home-services jobs booked online come in after hours.**

Texts get answered: SMS gets an 11% reply rate within 24 hours, against 1 to 3% for email. Most homeowners still prefer the phone (58%), so we offer both.

*Sources: BUSINESS CallRail · BUSINESS Salesmessage 2026 benchmark · BUSINESS Tinuiti 2024 Home Services Study*

<!-- id: service.step7.design -->
**Design notes:**

> 

### Step 8 of 9

![service step 8](shots/service-step8.png)

**Visual**

<!-- id: service.step8.visual -->
- Google profile, reviews, free audits | Your | business | Asking | AI | Looking for | a website | Hitting | voicemail | Don't want | to call | Don't trust | you yet | Brightside

**Card**

<!-- id: service.step8.card -->
CUSTOMERS WHO DO NOT TRUST YOUR BUSINESS YET

A kept-up Google profile and reviews, plus free audits or mockups for people still deciding.

**97% of consumers read online reviews.**

41% always read them, up from 29% a year earlier. A complete Google Business Profile makes customers 2.7x more likely to see a business as reputable, and learning resources convert 27.4% of form viewers against 22.16% for all forms.

*Sources: BUSINESS BrightLocal Local Consumer Review Survey 2026 · BUSINESS BrightLocal · BUSINESS MailerLite*

<!-- id: service.step8.design -->
**Design notes:**

> 

### Step 9 of 9

![service step 9](shots/service-step9.png)

**Visual**

<!-- id: service.step9.visual -->
- Every line, answered fast | Your | business | Asking | AI | Looking for | a website | Hitting | voicemail | Don't want | to call | Don't trust | you yet | Brightside

**Card**

<!-- id: service.step9.card -->
**Answering fast is what turns these customers into leads.**

Firms that tried to reach an online lead within an hour were nearly 7x as likely to qualify it as firms an hour slower, and 60x+ as likely as firms waiting 24+ hours. Raising answer, lead and conversion rates by 5 points each yields about 38% more jobs from the same calls.

*Sources: ACADEMIC HBR, Oldroyd et al. 2011 (BYU record) · BUSINESS Invoca*

<!-- id: service.step9.design -->
**Design notes:**

> 

### Result

<!-- id: service.result -->
- Result
- Partly supported.
- The research on answering fast is strong, and some of it is academic. The rest shows how customers search, book and decide who to trust. It doesn't yet show a business getting more leads after adding these services. Our first clients will give us that number.

<!-- id: service.design -->
**Design notes:**

> 

---

## Target customer

<!-- id: target-customer.header -->
- Test 3
- Target customer
- Which businesses would pay the most for this?

### Step 1 of 8

![target-customer step 1](shots/target-customer-step1.png)

**Visual**

<!-- id: target-customer.step1.visual -->
- Six ranked targets | #1 | HVAC | $50–$90 | per lead, our estimate | #2 | Plumbing | $40–$75 | per lead, our estimate | #3 | Roofing and storm restoration | $75–$150 | per lead, our estimate | #4 | Pest control and termites | $30–$60 | per lead, our estimate | #5 | Damage restoration | $100–$175 | per lead, our estimate | #6 | Electrical | $40–$75 | per lead, our estimate

**Card**

<!-- id: target-customer.step1.card -->
**Three things make a business worth targeting.**

We look for urgent jobs worth thousands of dollars, owners who already pay for leads, and enough of these businesses in Georgia to fill a client list.

- HVAC jobs reach about $12,000.

- HVAC owners already pay $76.45 per lead for Google local ads.

- Georgia ranks #8 of 52 states by plumbing, heating and AC businesses.

*Sources: BUSINESS Contractor Mag · OTHER 99calls · OTHER SMB density (Census CBP)*

<!-- id: target-customer.step1.design -->
**Design notes:**

> 

### Step 2 of 8

![target-customer step 2](shots/target-customer-step2.png)

**Visual**

<!-- id: target-customer.step2.visual -->
- Ranked target 1 of 6 | #1 | HVAC | $50–$90 | per lead, our estimate | #2 | Plumbing | $40–$75 | per lead, our estimate | #3 | Roofing and storm restoration | $75–$150 | per lead, our estimate | #4 | Pest control and termites | $30–$60 | per lead, our estimate | #5 | Damage restoration | $100–$175 | per lead, our estimate | #6 | Electrical | $40–$75 | per lead, our estimate

**Card**

<!-- id: target-customer.step2.card -->
RANK 1

**HVAC**

Suggested price per lead: $50–$90 (our estimate)

- Georgia ranks #8 of 52 states by plumbing, heating and AC businesses.

- Leads run $30 to $90, 25 to 40% become jobs, and jobs reach about $12,000.

- Google local ads average $76.45 per lead.

*Sources: OTHER SMB density (Census CBP) · BUSINESS Contractor Mag · OTHER 99calls*

<!-- id: target-customer.step2.design -->
**Design notes:**

> 

### Step 3 of 8

![target-customer step 3](shots/target-customer-step3.png)

**Visual**

<!-- id: target-customer.step3.visual -->
- Ranked target 2 of 6 | #1 | HVAC | $50–$90 | per lead, our estimate | #2 | Plumbing | $40–$75 | per lead, our estimate | #3 | Roofing and storm restoration | $75–$150 | per lead, our estimate | #4 | Pest control and termites | $30–$60 | per lead, our estimate | #5 | Damage restoration | $100–$175 | per lead, our estimate | #6 | Electrical | $40–$75 | per lead, our estimate

**Card**

<!-- id: target-customer.step3.card -->
RANK 2

**Plumbing**

Suggested price per lead: $40–$75 (our estimate)

- Emergency repairs are a major revenue source. Leads run $25 to $75, and 30 to 45% become jobs.

- Georgia has 3,657 plumbing, heating and AC businesses, in one Census category that includes HVAC.

- Google local ads average $56.90 per lead.

*Sources: BUSINESS IBISWorld · BUSINESS Contractor Mag · OTHER SMB density (Census CBP) · OTHER 99calls*

<!-- id: target-customer.step3.design -->
**Design notes:**

> 

### Step 4 of 8

![target-customer step 4](shots/target-customer-step4.png)

**Visual**

<!-- id: target-customer.step4.visual -->
- Ranked target 3 of 6 | #1 | HVAC | $50–$90 | per lead, our estimate | #2 | Plumbing | $40–$75 | per lead, our estimate | #3 | Roofing and storm restoration | $75–$150 | per lead, our estimate | #4 | Pest control and termites | $30–$60 | per lead, our estimate | #5 | Damage restoration | $100–$175 | per lead, our estimate | #6 | Electrical | $40–$75 | per lead, our estimate

**Card**

<!-- id: target-customer.step4.card -->
RANK 3

**Roofing and storm restoration**

Suggested price per lead: $75–$150 (our estimate)

- State Farm paid about $110M in Georgia hail claims in 2025, and the average Atlanta hail claim is over $8,200.

- Paid-search roofing leads cost $228.15, and storms bring call spikes small crews can't answer.

*Sources: BUSINESS State Farm via Athens CEO · BUSINESS Live Insurance News · OTHER Pipelineon (LocaliQ 2025)*

<!-- id: target-customer.step4.design -->
**Design notes:**

> 

### Step 5 of 8

![target-customer step 5](shots/target-customer-step5.png)

**Visual**

<!-- id: target-customer.step5.visual -->
- Ranked target 4 of 6 | #1 | HVAC | $50–$90 | per lead, our estimate | #2 | Plumbing | $40–$75 | per lead, our estimate | #3 | Roofing and storm restoration | $75–$150 | per lead, our estimate | #4 | Pest control and termites | $30–$60 | per lead, our estimate | #5 | Damage restoration | $100–$175 | per lead, our estimate | #6 | Electrical | $40–$75 | per lead, our estimate

**Card**

<!-- id: target-customer.step5.card -->
RANK 4

**Pest control and termites**

Suggested price per lead: $30–$60 (our estimate)

- Terminix ranks Georgia #4 nationally for termite services, and UGA places Georgia in the termite belt.

- 74% of revenue is recurring, and a 3-year quarterly-plan customer is worth $1,620 or more (secondhand).

- Pest control search ads averaged $45.60 per lead in 2023, among the cheapest home-services categories.

*Sources: BUSINESS / ACADEMIC Terminix · BUSINESS / ACADEMIC UGA Extension · OTHER Cube Creative · BUSINESS LocaliQ*

<!-- id: target-customer.step5.design -->
**Design notes:**

> 

### Step 6 of 8

![target-customer step 6](shots/target-customer-step6.png)

**Visual**

<!-- id: target-customer.step6.visual -->
- Ranked target 5 of 6 | #1 | HVAC | $50–$90 | per lead, our estimate | #2 | Plumbing | $40–$75 | per lead, our estimate | #3 | Roofing and storm restoration | $75–$150 | per lead, our estimate | #4 | Pest control and termites | $30–$60 | per lead, our estimate | #5 | Damage restoration | $100–$175 | per lead, our estimate | #6 | Electrical | $40–$75 | per lead, our estimate

**Card**

<!-- id: target-customer.step6.card -->
RANK 5

**Damage restoration**

Suggested price per lead: $100–$175 (our estimate)

- Emergency work with big jobs. Google local ads average $194 per lead, and pay-per-call buyers pay a $201 median for water-damage calls and $193 for fire.

- Georgia homeowners filed 4,000 lightning claims in 2025, 4th nationally, averaging over $22,000 each.

*Sources: OTHER 99calls · BUSINESS Atlanta News First (Insurance Information Institute)*

<!-- id: target-customer.step6.design -->
**Design notes:**

> 

### Step 7 of 8

![target-customer step 7](shots/target-customer-step7.png)

**Visual**

<!-- id: target-customer.step7.visual -->
- Ranked target 6 of 6 | #1 | HVAC | $50–$90 | per lead, our estimate | #2 | Plumbing | $40–$75 | per lead, our estimate | #3 | Roofing and storm restoration | $75–$150 | per lead, our estimate | #4 | Pest control and termites | $30–$60 | per lead, our estimate | #5 | Damage restoration | $100–$175 | per lead, our estimate | #6 | Electrical | $40–$75 | per lead, our estimate

**Card**

<!-- id: target-customer.step7.card -->
RANK 6

**Electrical**

Suggested price per lead: $40–$75 (our estimate)

- Georgia has 3,176 electrical contractors (Census, 2024).

- Google local ads average $35.70 per lead.

- Service Direct lists electrician leads at $55 to $175 each.

- Calls are less urgent than HVAC or plumbing (our judgment).

*Sources: GOV SMB density (Census CBP) · OTHER 99calls · BUSINESS Clicks Geek*

<!-- id: target-customer.step7.design -->
**Design notes:**

> 

### Step 8 of 8

![target-customer step 8](shots/target-customer-step8.png)

**Visual**

<!-- id: target-customer.step8.visual -->
- All six targets | #1 | HVAC | $50–$90 | per lead, our estimate | #2 | Plumbing | $40–$75 | per lead, our estimate | #3 | Roofing and storm restoration | $75–$150 | per lead, our estimate | #4 | Pest control and termites | $30–$60 | per lead, our estimate | #5 | Damage restoration | $100–$175 | per lead, our estimate | #6 | Electrical | $40–$75 | per lead, our estimate

**Card**

<!-- id: target-customer.step8.card -->
**Some trades are a poor fit for pay-per-lead.**

- Tree service. The median pay-per-call payout is only $12.21.

- Law firms. Bar rules on paying for referrals can make per-lead billing a problem. No source found.

- Dental and medical. Patient-privacy rules add cost and risk to call handling. No source found.

- Roofing, vetted first. Georgia requires no state roofing license, bond or exam, so we check a roofer's reviews before signing them.

*Sources: BUSINESS Lead Smart Inc · OTHER Storm damage guide*

<!-- id: target-customer.step8.design -->
**Design notes:**

> 

### Result

<!-- id: target-customer.result -->
- Result
- Supported.
- Start with HVAC and plumbing for steady year-round clients, add roofing before Atlanta's spring hail season, and use pest control and restoration to round out the book.
- Suggested prices are our own estimates from these benchmarks, not published figures.

<!-- id: target-customer.design -->
**Design notes:**

> 

---

## Customer preferences

<!-- id: customer-preferences.header -->
- Test 4
- Customer preferences
- What do our customers want to hear?

### Step 1 of 7

![customer-preferences step 1](shots/customer-preferences-step1.png)

**Visual**

<!-- id: customer-preferences.step1.visual -->
- What owners usually hear | A typical agency pitch | To: the front desk | Up to $3,000 a month, results or not | Sign a long-term contract | A vague monthly report | AI-powered marketing

**Card**

<!-- id: customer-preferences.step1.card -->
**Most of these owners have already paid an agency.**

- 52% of small businesses pay someone else for their marketing, most of them up to $3,000 a month.

*Sources: BUSINESS vcita press release*

<!-- id: customer-preferences.step1.design -->
**Design notes:**

> 

### Step 2 of 7

![customer-preferences step 2](shots/customer-preferences-step2.png)

**Visual**

<!-- id: customer-preferences.step2.visual -->
- What owners usually hear | A typical agency pitch | To: the front desk | Up to $3,000 a month, results or not | Sign a long-term contract | Billed each Friday, up to a monthly cap you set | A vague monthly report | AI-powered marketing

**Card**

<!-- id: customer-preferences.step2.card -->
**Many of them leave within the first year.**

- 40% of those owners drop or switch their agency, and more than half of them leave 6 to 12 months in.

- Their advice to other owners hiring an agency: don't sign a long-term contract.

*Sources: BUSINESS vcita press release · OTHER How Businesses Hire Agencies report*

<!-- id: customer-preferences.step2.design -->
**Design notes:**

> 

### Step 3 of 7

![customer-preferences step 3](shots/customer-preferences-step3.png)

**Visual**

<!-- id: customer-preferences.step3.visual -->
- What owners usually hear | A typical agency pitch | To: the front desk | Up to $3,000 a month, results or not | $0 upfront. Pay only for qualified leads. | Sign a long-term contract | Billed each Friday, up to a monthly cap you set | A vague monthly report | AI-powered marketing

**Card**

<!-- id: customer-preferences.step3.card -->
**They leave when they can't see results.**

- 60% said no return and no real results was the main reason they dropped an agency.

- Value for money is the first thing they look at when choosing one.

- Turning leads into paying customers was the top reason they hired an agency in the first place (19.2%).

*Sources: BUSINESS vcita 2025, via Localogy · BUSINESS vcita / inTandem · BUSINESS vcita press release*

<!-- id: customer-preferences.step3.design -->
**Design notes:**

> 

### Step 4 of 7

![customer-preferences step 4](shots/customer-preferences-step4.png)

**Visual**

<!-- id: customer-preferences.step4.visual -->
- What owners usually hear | A typical agency pitch | To: the front desk | Up to $3,000 a month, results or not | $0 upfront. Pay only for qualified leads. | Sign a long-term contract | Billed each Friday, up to a monthly cap you set | A vague monthly report | Call recordings and a lead log with every charge | AI-powered marketing

**Card**

<!-- id: customer-preferences.step4.card -->
**They want to see what they paid for.**

- Missed goals, a lack of transparency and better offers elsewhere were the top reasons owners walked away.

- 60 to 70% rated regular reporting, an honest fit check and reasonable expectations as very or extremely important (an older survey).

*Sources: BUSINESS vcita, via Editor & Publisher · BUSINESS Search Engine Land*

<!-- id: customer-preferences.step4.design -->
**Design notes:**

> 

### Step 5 of 7

![customer-preferences step 5](shots/customer-preferences-step5.png)

**Visual**

<!-- id: customer-preferences.step5.visual -->
- What owners usually hear | A typical agency pitch | To: the front desk | To: the owner | Up to $3,000 a month, results or not | $0 upfront. Pay only for qualified leads. | Sign a long-term contract | Billed each Friday, up to a monthly cap you set | A vague monthly report | Call recordings and a lead log with every charge | AI-powered marketing

**Card**

<!-- id: customer-preferences.step5.card -->
**The owner makes the call, usually alone.**

So we pitch the owner, not whoever picks up the phone.

- 98% of owners are responsible for marketing decisions, and 85% make them alone.

*Sources: BUSINESS BrightLocal SMB Marketing Report 2026*

<!-- id: customer-preferences.step5.design -->
**Design notes:**

> 

### Step 6 of 7

![customer-preferences step 6](shots/customer-preferences-step6.png)

**Visual**

<!-- id: customer-preferences.step6.visual -->
- What owners usually hear | A typical agency pitch | To: the front desk | To: the owner | Up to $3,000 a month, results or not | $0 upfront. Pay only for qualified leads. | Sign a long-term contract | Billed each Friday, up to a monthly cap you set | A vague monthly report | Call recordings and a lead log with every charge | AI-powered marketing | Leads first. AI only takes overflow and after-hours calls.

**Card**

<!-- id: customer-preferences.step6.card -->
**Their customers would rather talk to a person.**

AI isn't the selling point. Leads are. The AI only picks up the calls the team would have missed.

- 4 in 5 consumers would pick a home-service business where a person answers over one that uses AI.

- 83% of 6,000 adults would rather speak to a real person than an AI when they contact a business.

*Sources: BUSINESS ServiceForge survey, via CMM · BUSINESS AnswerConnect/OnePoll, via Entrepreneur*

<!-- id: customer-preferences.step6.design -->
**Design notes:**

> 

### Step 7 of 7

![customer-preferences step 7](shots/customer-preferences-step7.png)

**Visual**

<!-- id: customer-preferences.step7.visual -->
- What we say instead | Brightside's pitch | To: the owner | $0 upfront. Pay only for qualified leads. | Billed each Friday, up to a monthly cap you set | Call recordings and a lead log with every charge | Leads first. AI only takes overflow and after-hours calls.

**Card**

<!-- id: customer-preferences.step7.card -->
**So our pitch leads with leads.**

We open with results the owner can count, show every lead behind every charge, keep the price clear, and talk to the owner directly.

<!-- id: customer-preferences.step7.design -->
**Design notes:**

> 

### Result

<!-- id: customer-preferences.result -->
- Result
- Supported.
- The research is clear on why owners leave agencies. Whether this pitch wins them over is something our first sales calls will show.

<!-- id: customer-preferences.design -->
**Design notes:**

> 

---

## MVP

![mvp](shots/mvp.png)

<!-- id: mvp.text -->
- Test 5
- MVP
- What is the smallest version we can sell?
- brightside website
- Everything we offer
- Pricing
- Example automations
- Link coming soon
- A website we direct our interested customers to so they can see everything we offer, our pricing, and some example automations.
- Our minimum service
- Grab the leads a business missed
- Once that happens
- Steady cash flow, or referrals to other businesses
- Then
- Scale
- Our minimum service would be grabbing leads that a business missed, once we make steady cash flow from pulling in missed leads or get referred to other businesses, then we can scale
- .

<!-- id: mvp.design -->
**Design notes:**

> 

---

## Pricing

<!-- id: pricing.header -->
- Test 6
- Pricing
- Will owners pay for leads this way?

### Step 1 of 9

![pricing step 1](shots/pricing-step1.png)

**Visual**

<!-- id: pricing.step1.visual -->
- US employer firms, 2025 | 94% | had a financial challenge

**Card**

<!-- id: pricing.step1.card -->
**Small businesses are short on cash.**

So the offer asks for nothing upfront.

- 94% of US employer firms reported at least one financial challenge in 2025, most often rising costs.

- For firms under $1M in revenue it was 95%.

- Paying operating expenses was the top reason firms looked for financing (56%).

*Sources: GOV Federal Reserve SBCS via FRED · GOV Federal Reserve SBCS via FRED · GOV Fed 2026 Report on Employer Firms*

<!-- id: pricing.step1.design -->
**Design notes:**

> 

### Step 2 of 9

![pricing step 2](shots/pricing-step2.png)

**Visual**

<!-- id: pricing.step2.visual -->
- A month with no results | Retainer | The full fee | owed | Hybrid | About $2,000 | owed | Pay per result | $0 | owed

**Card**

<!-- id: pricing.step2.card -->
**In a bad month, the client owes nothing.**

We carry the risk of a slow week, not the owner.

- In a month with no results, a client owes $0 under pay-per-result, about $2,000 under a hybrid, and the full fee under a retainer.

*Sources: BUSINESS SaaSHero*

<!-- id: pricing.step2.design -->
**Design notes:**

> 

### Step 3 of 9

![pricing step 3](shots/pricing-step3.png)

**Visual**

<!-- id: pricing.step3.visual -->
- A Friday charge | Brightside | Friday | Setup fee | $0 | Monthly retainer | $0 | Upfront | $0 | Qualified leads this week | × your price | Monthly cap | Set by you

**Card**

<!-- id: pricing.step3.card -->
**The offer.**

- $0 setup, $0 monthly retainer, $0 upfront. A card on file is billed every Friday, only for the qualified leads we delivered that week, up to a monthly cap the owner sets.

<!-- id: pricing.step3.design -->
**Design notes:**

> 

### Step 4 of 9

![pricing step 4](shots/pricing-step4.png)

**Visual**

<!-- id: pricing.step4.visual -->
- A Friday charge | Brightside | Friday | Setup fee | $0 | Monthly retainer | $0 | Upfront | $0 | Qualified leads this week | × your price | Monthly cap | Set by you

**Card**

<!-- id: pricing.step4.card -->
**Owners already buy leads this way.**

- Google's local ads already charge per lead, and lead marketplaces sell within a monthly budget, so the cap will feel familiar.

- Competitor Service Direct lets contractors set their own price per lead, with no term contract.

*Sources: BUSINESS Housecall Pro · BUSINESS Hook Agency · BUSINESS Clicks Geek*

<!-- id: pricing.step4.design -->
**Design notes:**

> 

### Step 5 of 9

![pricing step 5](shots/pricing-step5.png)

**Visual**

<!-- id: pricing.step5.visual -->
- What gets billed | Calls with a question and hangs up | Not a lead | Books a visit for Saturday | Lead | Books a free audit or mockup | Lead | Same customer calls again | Not billed again | Books, then cancels | Credited next Friday

**Card**

<!-- id: pricing.step5.card -->
**Only real customers count as leads.**

- A lead is a customer whose last contact with the business shows they were going to use the service, or already used it. Each person counts once, ever.

- If a billed customer cancels, the client gets a credit on the next Friday charge. Credits are never paid out as cash.

<!-- id: pricing.step5.design -->
**Design notes:**

> 

### Step 6 of 9

![pricing step 6](shots/pricing-step6.png)

**Visual**

<!-- id: pricing.step6.visual -->
- What gets billed | Calls with a question and hangs up | Not a lead | Books a visit for Saturday | Lead | Books a free audit or mockup | Lead | Same customer calls again | Not billed again | Books, then cancels | Credited next Friday | Missed call we win back | 50% rate

**Card**

<!-- id: pricing.step6.card -->
**Recovered missed calls cost half.**

- A missed call we win back is billed at 50% of the new-lead rate, since the client already paid to bring that caller in.

<!-- id: pricing.step6.design -->
**Design notes:**

> 

### Step 7 of 9

![pricing step 7](shots/pricing-step7.png)

**Visual**

<!-- id: pricing.step7.visual -->
- Price per lead | $ | 0 | $ | 100 | $ | 200 | $ | 300 | HVAC | Plumbing | Roofing | Pest control | no market benchmark found | Restoration | Electrical | Our price | Lead sellers (range or median) | Google local ads

**Card**

<!-- id: pricing.step7.card -->
**Our prices sit at or below what other lead sellers charge.**

We compare against agencies and lead sellers, not Google's ads, because our leads come from more than search. Roofing's top end is the exception.

- Service Direct lists $60–$255 per plumbing lead and $65–$325 per air-conditioning lead.

- Roofing leads with a booked appointment sell for a $130 median, below our $150 top end.

- Google local ads average $35.70 per electrical lead, $56.90 plumbing, $65.80 roofing, $76.45 HVAC and $194 damage restoration.

*Sources: BUSINESS Clicks Geek · BUSINESS Lead Smart Inc · OTHER 99calls*

<!-- id: pricing.step7.design -->
**Design notes:**

> 

### Step 8 of 9

![pricing step 8](shots/pricing-step8.png)

**Visual**

<!-- id: pricing.step8.visual -->
- Price per lead | $ | 0 | $ | 100 | $ | 200 | $ | 300 | HVAC | Plumbing | Roofing | Pest control | no market benchmark found | Restoration | Electrical | Our cost per client: under $30 | Our price | Lead sellers (range or median) | Google local ads

**Card**

<!-- id: pricing.step8.card -->
**One lead pays for a client.**

- Our cost per client is under $30 for the website, AI receptionist and texting, so one new lead at any of our prices covers it.

<!-- id: pricing.step8.design -->
**Design notes:**

> 

### Step 9 of 9

![pricing step 9](shots/pricing-step9.png)

**Visual**

<!-- id: pricing.step9.visual -->
- A Friday charge | Brightside | Friday | Setup fee | $0 | Monthly retainer | $0 | Upfront | $0 | Qualified leads this week | × your price | Monthly cap | Set by you | Call recordings | Lead log

**Card**

<!-- id: pricing.step9.card -->
**Where this pricing can break.**

Every Friday charge comes with call recordings and a lead log. They settle disputes with the client, and with the bank if a charge is challenged.

- When it's unclear where a lead came from, paying per result causes more arguments than it solves.

- No pricing model guarantees lead quality. The terms do, which is why the lead definition is written down.

*Sources: BUSINESS MarketerHire · BUSINESS The Smarketers*

<!-- id: pricing.step9.design -->
**Design notes:**

> 

### Result

<!-- id: pricing.result -->
- Result
- Partly supported.
- We found no study showing pay-per-lead beats retainers for agency profit, and none comparing weekly with monthly billing. Those parts of the offer rest on reasoning, not data.

<!-- id: pricing.design -->
**Design notes:**

> 

---

## Brand identity

<!-- id: brand-identity.header -->
- Test 7
- Brand identity
- Does the brand say what we do?

### Step 1 of 5

![brand-identity step 1](shots/brand-identity-step1.png)

**Visual**

<!-- id: brand-identity.step1.visual -->
- The logo

**Card**

<!-- id: brand-identity.step1.card -->
OUR VALUE PROPOSITION

> We continuously generate, recover, and deliver qualified leads to small businesses, managing the entire process while giving business owners the flexibility to be as involved as they choose.

<!-- id: brand-identity.step1.design -->
**Design notes:**

> 

### Step 2 of 5

![brand-identity step 2](shots/brand-identity-step2.png)

**Visual**

<!-- id: brand-identity.step2.visual -->
- The logo

**Card**

<!-- id: brand-identity.step2.card -->
**The business sits at the center.**

The nucleus is the small business we work for. It stays put and keeps doing the work it's good at.

<!-- id: brand-identity.step2.design -->
**Design notes:**

> 

### Step 3 of 5

![brand-identity step 3](shots/brand-identity-step3.png)

**Visual**

<!-- id: brand-identity.step3.visual -->
- The logo | Generate | Recover | Deliver

**Card**

<!-- id: brand-identity.step3.card -->
**Three orbits: generate, recover, deliver.**

The outer ring is where we find new leads, the middle ring is where we win back the ones the business missed, and the inner ring hands them over. We run all three, and they never stop. An owner can step into any ring or leave it to us.

<!-- id: brand-identity.step3.design -->
**Design notes:**

> 

### Step 4 of 5

![brand-identity step 4](shots/brand-identity-step4.png)

**Visual**

<!-- id: brand-identity.step4.visual -->
- The logo | Generate | Recover | Deliver

**Card**

<!-- id: brand-identity.step4.card -->
**The people are the leads.**

Each figure on the rings is a customer on the way to the business.

<!-- id: brand-identity.step4.design -->
**Design notes:**

> 

### Step 5 of 5

![brand-identity step 5](shots/brand-identity-step5.png)

**Visual**

<!-- id: brand-identity.step5.visual -->
- Color scheme | Red | #FF0052 | Yellow | #FFD400 | Blue | #0055DA | Green | #00C68D

**Card**

<!-- id: brand-identity.step5.card -->
**The colors tell the same story across this site.**

- Red. A lead that got away. The missed calls in Test 1 and the agency lines we struck in Test 4.

- Yellow. Money and caution. Prices, and results we only partly support.

- Blue. Brightside itself. The orbits in the logo and the ropes in Test 2.

- Green. A lead caught and delivered. It's the one brand color missing from the logo, because a green lead is what the logo is working toward.

<!-- id: brand-identity.step5.design -->
**Design notes:**

> 

<!-- id: brand-identity.design -->
**Design notes:**

> 

---

## Marketing campaign

<!-- id: marketing-campaign.header -->
- Test 8
- Marketing campaign
- Can we reach the owners who need this?

### Step 1 of 6

![marketing-campaign step 1](shots/marketing-campaign-step1.png)

**Visual**

<!-- id: marketing-campaign.step1.visual -->
- Who we call | HVAC | Georgia | Front desk | Owner | Plumbing | Georgia | Front desk | Owner | Roofing | Georgia | Front desk | Owner | Pest control | Georgia | Front desk | Owner | Restoration | Georgia | Front desk | Owner | Electrical | Georgia | Front desk | Owner

**Card**

<!-- id: marketing-campaign.step1.card -->
**We call the owner, not the front desk.**

Our list is Georgia contractors in the six trades from Test 3. Owners make marketing decisions alone, so the call goes straight to them.

<!-- id: marketing-campaign.step1.design -->
**Design notes:**

> 

### Step 2 of 6

![marketing-campaign step 2](shots/marketing-campaign-step2.png)

**Visual**

<!-- id: marketing-campaign.step2.visual -->
- The opening line | Call with the owner | Google now bills you for some of the calls you miss. | Calls nobody answers, during business hours, after 20 seconds.

**Card**

<!-- id: marketing-campaign.step2.card -->
**We open with a cost they already pay.**

The first thing an owner hears is that Google now charges for some of the calls they miss.

- Since Oct 1, 2026, Google bills its local ads for business-hours calls nobody answers if the caller waits more than 20 seconds.

*Sources: BUSINESS Google LSA help · BUSINESS Search Engine Land*

<!-- id: marketing-campaign.step2.design -->
**Design notes:**

> 

### Step 3 of 6

![marketing-campaign step 3](shots/marketing-campaign-step3.png)

**Visual**

<!-- id: marketing-campaign.step3.visual -->
- 1,000 dials, rough math | 1,000 | Dials | 133 | Owners reached | 3 or 4 | Meetings | Verified list: 13.3% answer, 2.7% of conversations book a meeting

**Card**

<!-- id: marketing-campaign.step3.card -->
**A clean list matters more than more dials.**

Rough math from the benchmarks: 1,000 dials to a verified list reach about 133 owners and book about 3 or 4 meetings.

- Only 3 to 10% of dials reach a live person on an unverified list.

- With verified contact data the answer rate was 13.3%, close to the 14.4% for warm leads.

- 2.7% of conversations turned into a meeting in 2026, up from 2.3%.

- It takes 3 call attempts on average to connect with someone.

*Sources: BUSINESS ZoomInfo · BUSINESS Cognism State of Outbound 2026 · BUSINESS Cognism · BUSINESS Carly on method · BUSINESS Cognism*

<!-- id: marketing-campaign.step3.design -->
**Design notes:**

> 

### Step 4 of 6

![marketing-campaign step 4](shots/marketing-campaign-step4.png)

**Visual**

<!-- id: marketing-campaign.step4.visual -->
- When we call | Mon | Tue | Wed | Thu | Fri | 8 | a | 9 | a | 10 | a | 11 | a | 12 | p | 1 | p | 2 | p | 3 | p | 4 | p

**Card**

<!-- id: marketing-campaign.step4.card -->
**We call when owners pick up.**

- Tuesday and Wednesday produced 44% of all meetings booked across more than 1.4 million calls.

- The best hour is 10 to 11 a.m., then 2 to 3 p.m.

- Contractors and field workers may answer more often around lunch.

*Sources: BUSINESS ZoomInfo · BUSINESS Cognism · OTHER Salesfully*

<!-- id: marketing-campaign.step4.design -->
**Design notes:**

> 

### Step 5 of 6

![marketing-campaign step 5](shots/marketing-campaign-step5.png)

**Visual**

<!-- id: marketing-campaign.step5.visual -->
- After every call | Call the owner | Text | Email | Follow-up email | 42% of replies

**Card**

<!-- id: marketing-campaign.step5.card -->
**Every call gets a text and an email after it.**

- Cold email averages a 3.43% reply rate, and the best campaigns pass 10%.

- The typical sender across 850 million emails got only 0.74%.

- Follow-ups bring in 42% of all replies.

*Sources: BUSINESS Instantly 2026 benchmark · BUSINESS Smartlead State of Cold Email 2026 · BUSINESS SmartReach*

<!-- id: marketing-campaign.step5.design -->
**Design notes:**

> 

### Step 6 of 6

![marketing-campaign step 6](shots/marketing-campaign-step6.png)

**Visual**

<!-- id: marketing-campaign.step6.visual -->
- Each client brings the next | Signed client

**Card**

<!-- id: marketing-campaign.step6.card -->
**Every signed client is asked for referrals.**

- 83% of small-business owners say referrals are where most of their own customers come from, up from 65% a year earlier.

- Word of mouth is also the most common way clients find a new agency.

*Sources: BUSINESS LocaliQ, via PPC Land · BUSINESS Valpak*

<!-- id: marketing-campaign.step6.design -->
**Design notes:**

> 

### Result

<!-- id: marketing-campaign.result -->
- Result
- Partly supported.
- Most cold-calling and cold-email benchmarks come from B2B software sales, not calls to local contractors. Treat them as rough guides.

<!-- id: marketing-campaign.design -->
**Design notes:**

> 

---
