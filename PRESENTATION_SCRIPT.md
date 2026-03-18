# NovaSynth AI — 5-Minute Presentation Script

## Design Rationale (Read This First)

### Why this structure?

A 5-minute presentation to a general audience with some business/tech background needs three things: **(1) a clear problem they can feel**, **(2) a solution they can understand**, and **(3) proof they can trust**. We follow the classic **Situation → Complication → Resolution** framework used in McKinsey-style executive presentations because it mirrors how humans naturally process persuasion: "Here's reality → here's why it's urgent → here's what to do."

### Why 5 speakers instead of 1-2?

Judges evaluate *team* dynamics, not just content. Splitting across 5 people signals collaboration and shared ownership. Each speaker gets ~60 seconds (roughly 130-150 words), which is enough to make one strong point without rushing. Transitions between speakers also create natural "breaths" that keep the audience engaged.

### Speaker assignments and reasoning:

| Speaker | Section | Why this person gets this section |
|---------|---------|----------------------------------|
| **Ethan** | Opening: The Situation | The opener sets energy and tone. Ethan introduces NovaSynth and the problem. First impressions anchor everything. |
| **Haven** | The Financial Reality | The financial case is the backbone of the argument. Haven walks through the cost trajectory and why the status quo fails. |
| **Will** | The Recommendation | The pivot moment — presenting the hybrid solution. Will bridges the problem to the answer and explains what "hybrid" actually means in plain terms. |
| **Evan** | The 24-Month Roadmap | Execution credibility. Evan walks through *how* this gets done with phases and decision gates, showing this isn't a fantasy — it's a plan. |
| **Zach** | Competitive Proof + The Ask | The closer seals the deal. Zach validates the recommendation with real-world analogs and delivers the specific board ask. Closers need to land with confidence. |

### Why this ordering of content?

1. **Situation first** — The audience needs context before they can evaluate a solution. If you lead with "we recommend hybrid infrastructure," no one knows why they should care.
2. **Financials second** — Numbers create urgency. Once the audience understands the problem emotionally (margin erosion, client risk), the financial proof makes it rational.
3. **Recommendation third (middle)** — The solution sits at the structural center, which is psychologically where the "answer" feels most natural after setup.
4. **Roadmap fourth** — Immediately after the recommendation, the audience's first question is "but can you actually do this?" The roadmap answers that preemptively.
5. **Competitive proof + ask last** — External validation (Scale AI, Cohere) removes the "this is theoretical" objection, and the specific dollar ask gives the judges something concrete to evaluate. Ending on the ask is standard board presentation technique — you close with what you want approved.

---

## Dashboard Navigation Plan

During the presentation, the dashboard should be visible on screen. Here's which tab to show during each speaker's section:

| Speaker | Dashboard Tab |
|---------|--------------|
| Ethan | **Executive Brief** (Tab 4) — HeroStats section visible |
| Haven | **Scenario Modeler** (Tab 1) — Cost comparison charts visible |
| Will | **Executive Brief** (Tab 4) — Recommendation block + Data Points |
| Evan | **Roadmap** (Tab 2) — Gantt timeline visible |
| Zach | **Market Intel** (Tab 3) — Competitive scatter chart, then back to **Executive Brief** for the Board Resolution |

---

## Full Script (Word-for-Word)

> **Total time: ~4 minutes 50 seconds** (leaves 10 seconds for transitions)
> Pacing guide: speak at a natural, confident pace — not rushed. Pause briefly at [PAUSE] markers.

---

### ETHAN — "The Situation" (~55 seconds)

*[Dashboard: Executive Brief tab, HeroStats visible]*

"Good afternoon. We're here today to present an infrastructure strategy recommendation for NovaSynth AI — a Series C artificial intelligence company based in Austin, Texas.

NovaSynth builds AI products for enterprise clients in financial services, healthcare, and logistics. They've raised 180 million dollars, they're valued at 420 million, and they're generating 62 million in annual recurring revenue with 110 percent year-over-year growth. [PAUSE]

But here's the problem.

NovaSynth runs entirely on rented cloud infrastructure — and that decision is now threatening the business. Their gross margin has dropped nine points in two years, from 67 percent down to 58 percent, because cloud compute costs are growing faster than revenue. [PAUSE]

And it gets worse. 75 percent of their revenue — 46 and a half million dollars — comes from clients who require data residency guarantees that their current cloud setup cannot fully satisfy.

The board has asked for a formal infrastructure strategy before their next funding round. That's what we're here to deliver."

*[Ethan steps back or gestures to Haven]*

---

### HAVEN — "The Financial Reality" (~60 seconds)

*[Dashboard: Switch to Scenario Modeler tab, cumulative cost chart visible]*

"To understand why this decision is urgent, let's look at the numbers.

NovaSynth currently needs about 350 GPU equivalents to serve their clients. By the end of 2026, that number is projected to grow to between 900 and 1,100 — roughly tripling demand in just two years. [PAUSE]

What you're seeing on screen is a 24-month total cost of ownership comparison across three strategies. If NovaSynth stays on cloud only, they're looking at 63 and a half to 79 million dollars over 24 months. A full on-premises build would cost 52 to 58 million. And a hybrid approach — owning the base workload while bursting to cloud for spikes — comes in at 58 to 67 and a half million. [PAUSE]

The critical insight is this: cloud-only costs exceed on-premises costs within 16 to 19 months. Every quarter NovaSynth waits, the gap widens. At their current growth rate, they'll be spending over 13 million dollars per quarter on cloud compute by early 2025. The status quo is not sustainable."

*[Haven gestures to Will]*

---

### WILL — "The Recommendation" (~55 seconds)

*[Dashboard: Switch to Executive Brief tab, Recommendation block + Decisive Data Points]*

"So our recommendation is this: NovaSynth should adopt a phased hybrid infrastructure strategy. [PAUSE]

What does that mean in plain terms? It means NovaSynth buys and operates their own GPU servers in a colocation facility to handle their predictable, everyday workload — that's the base load. And they keep their cloud accounts active for demand spikes, new client onboarding, and disaster recovery — that's the burst capacity.

Think of it like a restaurant that owns its kitchen equipment for daily service but still uses catering rentals for large events. You don't rent your oven every day, but you also don't buy a banquet hall for one night a year. [PAUSE]

This hybrid approach saves NovaSynth 5 and a half to 11 and a half million dollars versus cloud-only over 24 months. It improves gross margin impact by 5 to 6 percentage points. And critically, it solves the data residency problem for their largest clients — because NovaSynth controls the hardware, the facility, and the encryption keys."

*[Will gestures to Evan]*

---

### EVAN — "The 24-Month Roadmap" (~55 seconds)

*[Dashboard: Switch to Roadmap tab, Gantt timeline visible]*

"Now, we know what you're thinking: this sounds great on paper, but can they actually execute it? That's why we built a phased 24-month implementation plan with built-in decision gates. [PAUSE]

Phase 1 — months one through three — is foundation. NovaSynth hires an infrastructure director, selects a colocation facility, and begins hardware procurement. Capital outlay: 7 and a half million dollars. [PAUSE]

Phase 2 — months four through nine — is deployment. The first GPU cluster goes live, workloads begin migrating, and NovaSynth hits their first decision gate at month nine: is demand tracking to forecast? If yes, proceed. If no, pause and reassess. [PAUSE]

Phase 3 — months ten through eighteen — is scaling. A second cluster comes online, more workloads migrate to owned infrastructure, and data residency compliance is fully operational by month thirteen.

Phase 4 — months nineteen through twenty-four — is optimization. NovaSynth fine-tunes the split between owned and cloud, targets a gross margin recovery, and prepares the infrastructure story for their Series D. [PAUSE]

Every phase has a gate. This is not a one-shot, all-or-nothing bet."

*[Evan gestures to Zach]*

---

### ZACH — "The Proof + The Ask" (~55 seconds)

*[Dashboard: Switch to Market Intel tab, competitive scatter chart visible]*

"And this isn't theoretical. Other companies at NovaSynth's stage have made this exact move. [PAUSE]

Scale AI adopted a hybrid approach — owned GPUs plus AWS burst — and improved their gross margin by 12 points in 24 months. Cohere went colocation-first with cloud overflow and cut compute costs by 34 percent in 18 months. Meanwhile, Hugging Face stayed fully cloud-native and continues to face higher costs with less margin improvement. [PAUSE]

The pattern is clear: companies that own their base load and burst to cloud outperform those that stay cloud-only *or* go fully on-premises.

*[Dashboard: Switch to Executive Brief tab, Board Resolution section]*

So here is our ask. [PAUSE]

We are recommending the board approve Phase 1 capital expenditure of up to 8 and a half million dollars for GPU hardware and colocation infrastructure. Authorization to hire six infrastructure engineering roles. Authority to issue a colocation facility RFP. And a conditional approval of Phase 3 capital — 8 to 10 million — contingent on passing the decision gates at months nine and twelve.

This is a 24-month plan that pays for itself. Thank you."

---

## Talking Points (Extracted from Script)

> **Purpose:** These are the key ideas each speaker must communicate, even if they go off-script or lose their place. As long as each speaker hits their talking points, the presentation holds together.

### Ethan — The Situation
- NovaSynth is a fast-growing AI company ($62M ARR, 110% YoY, $420M valuation)
- They serve enterprise clients in financial services, healthcare, and logistics
- **Problem 1:** Gross margin has eroded 9 points (67% → 58%) due to cloud costs
- **Problem 2:** 75% of revenue ($46.5M) is at risk from data residency requirements
- The board wants a strategy before the next funding round

### Haven — The Financial Reality
- GPU demand is tripling: ~350 today → 900-1,100 by Q4 2026
- 24-month TCO: Cloud-only ($63.5-79M) vs. Hybrid ($58-67.5M) vs. On-Prem ($52-58M)
- Cloud-only exceeds on-prem TCO within 16-19 months (the crossover)
- Quarterly cloud spend will exceed $13M by early 2025
- The status quo is unsustainable — waiting makes it worse

### Will — The Recommendation
- **Recommend:** Phased hybrid infrastructure (own base load + cloud burst)
- Plain-language analogy: restaurant owns its kitchen, rents for banquets
- Hybrid saves $5.5-11.5M vs. cloud-only over 24 months
- Gross margin improvement of 5-6 percentage points vs. cloud-only
- Solves data residency: NovaSynth controls hardware, facility, and encryption keys

### Evan — The 24-Month Roadmap
- **Phase 1 (M1-3):** Hire infra director, select colo, procure hardware — $7.5M CapEx
- **Phase 2 (M4-9):** First cluster live, workload migration begins, decision gate at M9
- **Phase 3 (M10-18):** Second cluster, full data residency compliance by M13
- **Phase 4 (M19-24):** Optimize owned/cloud split, prepare Series D infra narrative
- Every phase has a decision gate — this is not an all-or-nothing bet

### Zach — The Proof + The Ask
- Scale AI (hybrid): +12 margin points in 24 months
- Cohere (colo-first): -34% compute COGS in 18 months
- Hugging Face (cloud-only): flexibility but higher costs, less margin improvement
- **The Ask:** $8.5M Phase 1 CapEx, 6 infra hires, colo RFP authority, conditional Phase 3 approval
- "A 24-month plan that pays for itself"

---

## Q&A Preparation (10 Questions)

> **Strategy note:** We prepared these 10 questions because they represent the most likely challenges a panel would raise. They fall into four categories: **(1) Why not a different approach?** (questions 1-3), **(2) What if assumptions are wrong?** (questions 4-6), **(3) Can you actually execute?** (questions 7-8), and **(4) What are the risks?** (questions 9-10). Each question has a suggested answerer, but anyone can jump in.

> **General Q&A advice:** Lead with the answer, then support with one data point. Don't ramble. If you don't know, say "That's a great question — here's what we do know..." and pivot to a related fact.

---

### Q1: "Why not just stay on cloud? It's simpler and requires no upfront capital."

**Suggested answerer:** Haven (owns the financial narrative)

**Why they'd ask this:** This is the default objection. Cloud is the path of least resistance, and the judges want to see if you can defend leaving it.

**Answer:**
"That's the most natural instinct, and it's exactly why NovaSynth has stayed cloud-only until now. But the math no longer supports it. Cloud-only costs NovaSynth 63 and a half to 79 million dollars over 24 months — that's 5 and a half to 11 and a half million *more* than hybrid. Their gross margin would decline another 18 to 22 points, which at a Series C stage signals to investors that the business doesn't scale. And cloud-only doesn't solve the data residency problem that puts 75 percent of their revenue at risk. Simplicity is valuable, but not when it costs you 46 million dollars in at-risk revenue and destroys your margin story before a Series D."

**Killer stat:** Cloud-only exceeds on-prem TCO within 16-19 months — the crossover is already imminent.

---

### Q2: "Why not go fully on-premises? It has the lowest total cost."

**Suggested answerer:** Will (owns the recommendation rationale)

**Why they'd ask this:** The TCO table shows on-prem is cheapest. Judges will test whether you considered it seriously.

**Answer:**
"You're right that on-prem has the lowest raw TCO at 52 to 58 million. But there are three reasons we don't recommend it. First, the upfront CapEx is 28 to 34 million dollars — that's nearly 20 percent of NovaSynth's total raised capital, which is too aggressive for a Series C company that hasn't proven infrastructure operations capability. Second, Mistral AI took this approach and hit a scaling bottleneck in Year 2 because they couldn't spin up capacity fast enough for demand spikes. Third, full on-prem scores HIGH on supply chain risk, time-to-scale, and disaster recovery. Hybrid gives us 70 to 80 percent of the cost savings with a fraction of the execution risk."

**Killer stat:** $30M+ CapEx = 17% of NovaSynth's total raised capital — too much concentration for a company at this stage.

---

### Q3: "What exactly do you mean by 'hybrid'? How does the split work?"

**Suggested answerer:** Will

**Why they'd ask this:** "Hybrid" is a buzzword. They want to know you understand the mechanics.

**Answer:**
"Hybrid means NovaSynth owns GPU servers in a colocation facility for their predictable, steady-state workload — that's the base load, roughly 50 to 60 percent of demand by month 18. The remaining capacity stays on cloud — AWS and GCP — for demand spikes, new client pilots, and geographic redundancy. The colocation facility is a third-party data center where NovaSynth rents rack space, power, and cooling, but owns and controls the actual hardware. This gives them data residency control — they own the servers and encryption keys — while keeping cloud accounts active for burst flexibility. The ratio shifts over time based on demand, which is why our roadmap has decision gates."

**Killer stat:** The 50/50 hybrid split saves $5.5-11.5M vs. cloud-only while preserving burst capacity for unpredictable demand.

---

### Q4: "What if GPU prices drop significantly? Doesn't that change the math?"

**Suggested answerer:** Haven

**Why they'd ask this:** Technology costs historically decline. They're testing whether your model is fragile.

**Answer:**
"It's a fair concern, and we built decision gates specifically for this scenario. If GPU prices drop 40 percent, the cloud-only TCO does come down — but so does the cost of purchasing hardware. The relative advantage of ownership holds because the fundamental driver is *utilization*. NovaSynth is running at 97 percent peak utilization — they're paying cloud premium pricing for capacity they use almost continuously. Even with a 40 percent price drop, renting that capacity 24/7 is more expensive than owning it at those utilization levels. And the decision gate at month 9 explicitly evaluates whether cost assumptions are still tracking — if the market shifts dramatically, NovaSynth can adjust the owned-to-cloud ratio before committing Phase 3 capital."

**Killer stat:** At 97% peak utilization, NovaSynth pays full cloud pricing for what is essentially a permanent workload.

---

### Q5: "What if NovaSynth's revenue growth slows down? Your projections assume continued high growth."

**Suggested answerer:** Ethan

**Why they'd ask this:** Revenue risk is the biggest uncertainty. They want to see downside planning.

**Answer:**
"We modeled three scenarios for exactly this reason. Our base case uses 25 to 35 percent quarterly GPU growth, but our bear case drops that to 15 percent. Even in the bear scenario, hybrid still saves money versus cloud-only — the savings are smaller, but the CapEx is also smaller because Phase 3 capital is *contingent on passing the decision gates*. If growth disappoints and NovaSynth doesn't hit the gate criteria at month 9 or 12, they hold at Phase 2 investment and keep more workload on cloud. The phased structure means NovaSynth never commits more than 8 and a half million dollars before seeing real-world results. And even at 80 percent of projected ARR, the hybrid model delivers 62 to 65 percent gross margins versus 52 to 55 on cloud-only."

**Killer stat:** Phase 1 CapEx of $7.5M is only 4.2% of NovaSynth's total raised capital — a manageable bet even in a downside scenario.

---

### Q6: "How does this solve the data residency problem specifically?"

**Suggested answerer:** Zach

**Why they'd ask this:** Data residency is a compliance/legal concept. They want specifics, not hand-waving.

**Answer:**
"Three of NovaSynth's five largest enterprise clients have issued RFPs requiring data residency guarantees — meaning their data must be processed and stored on infrastructure that NovaSynth physically controls, with NovaSynth-managed encryption keys, in a jurisdiction the client approves. Cloud infrastructure doesn't satisfy this because the cloud provider — AWS or GCP — technically controls the physical hardware and has theoretical access to the environment. In a colocation model, NovaSynth owns the servers, manages the encryption, and the colocation provider only supplies power, cooling, and physical security — they have zero access to the data. This is the same model that financial services and healthcare companies use to meet regulatory requirements. Our roadmap targets full data residency compliance by month 13."

**Killer stat:** $46.5M in ARR — 75% of total revenue — is at risk if data residency is not resolved.

---

### Q7: "Can NovaSynth realistically hire the infrastructure talent to execute this?"

**Suggested answerer:** Evan

**Why they'd ask this:** Infrastructure engineering talent is scarce. Execution risk is real.

**Answer:**
"It's a legitimate concern, and it's why our Phase 1 timeline prioritizes the infrastructure director hire in the first 60 days. NovaSynth already has 120 engineers and 80 ML/AI specialists — they're not starting from zero on technical talent. The six new infrastructure roles are specialized but not exotic: systems engineers, network engineers, and a security specialist. The Austin tech market has a strong infrastructure talent pool, especially with recent layoffs at major cloud providers. Our roadmap also accounts for this risk — Phase 2 doesn't begin full workload migration until the team is in place, and the decision gate at month 3 evaluates hiring progress as a go/no-go criterion."

**Killer stat:** NovaSynth already has 200 technical employees — adding 6 infrastructure specialists is a 3% headcount increase, not a fundamental capability gap.

---

### Q8: "What's your exit strategy if this doesn't work?"

**Suggested answerer:** Zach

**Why they'd ask this:** Smart investors always ask about downside containment.

**Answer:**
"Three exit paths. First, the decision gates. If NovaSynth hits month 9 and demand isn't tracking, they hold at Phase 1 investment — 7 and a half million — and keep the rest on cloud. The gates are explicit pause-or-proceed checkpoints. Second, the hardware has resale value. H100 GPUs have a strong secondary market — GPU-as-a-Service providers and research institutions actively buy used clusters. NovaSynth could recover 50 to 70 percent of hardware costs through liquidation. Third, worst case, NovaSynth migrates workloads back to cloud within 30 to 60 days — the cloud accounts stay active throughout the hybrid period, so there's no re-onboarding delay. The maximum downside is the sunk cost of Phase 1, roughly 1.4 percent of their total valuation. The upside protects 46 and a half million in at-risk revenue."

**Killer stat:** Maximum downside is $7.5M (1.8% of valuation); maximum upside is protecting $46.5M in revenue and saving $5.5-11.5M in costs.

---

### Q9: "What happens if the colocation facility has an outage?"

**Suggested answerer:** Evan

**Why they'd ask this:** Single point of failure is a classic infrastructure concern.

**Answer:**
"This is exactly why we recommend hybrid and not full on-prem. In our model, approximately 40 to 50 percent of NovaSynth's workload remains on cloud at all times. If the colocation facility goes down, workloads automatically fail over to AWS and GCP within minutes — the cloud infrastructure is always warm, always ready. NovaSynth's clients experience a brief latency increase, not a full outage. This is actually *better* disaster recovery than the current cloud-only setup, because today NovaSynth depends entirely on their cloud providers' SLAs. With hybrid, they have two independent infrastructure paths. Colocation facilities also typically offer 99.99 percent uptime SLAs with redundant power and cooling."

**Killer stat:** 40-50% of workload stays on cloud at all times — the hybrid model has built-in redundancy that pure on-prem doesn't.

---

### Q10: "Why a 24-month timeline? Why not faster or slower?"

**Suggested answerer:** Ethan

**Why they'd ask this:** Timeline is a strategic choice. They want to see your reasoning.

**Answer:**
"Twenty-four months is driven by three constraints. First, the board wants a formal infrastructure strategy before the next funding round, which is likely 12 to 18 months out — we need to show meaningful progress and results by then. Second, cloud-only costs cross over on-prem costs at month 16 to 19 — so the financial urgency peaks within this window. Every month beyond that crossover, NovaSynth is paying a premium they don't need to. Third, 24 months gives enough time for a phased rollout with real decision gates — rushing to 12 months would compress hiring, procurement, and migration into an unrealistic timeline that increases execution risk. And going slower — say 36 months — means NovaSynth absorbs another 12 months of excessive cloud spend and risks losing data residency clients whose temporary compliance exceptions expire in late 2025. Twenty-four months balances urgency with execution realism."

**Killer stat:** Cloud-only exceeds on-prem TCO at month 16-19 — a 24-month plan captures the full savings window while allowing phased execution.

---

## Presentation Tips

### For all speakers:
- **Stand confidently.** Feet shoulder-width, hands visible. Don't cross arms or put hands in pockets.
- **Make eye contact with the judges**, not the screen. Glance at the dashboard to draw their attention to it, then look back.
- **Speak slower than you think you need to.** Five minutes feels short, but rushing sounds panicked. Trust the script — it's timed.
- **Use the dashboard as a visual aid, not a teleprompter.** Point to specific charts when referencing numbers, but don't read from the screen.

### Transitions between speakers:
- Keep transitions physical and natural. A small step forward, a brief "Thank you, [name]" nod, or simply beginning to speak is enough.
- Don't say "I'm going to hand it off to..." — just let the next person start. It saves time and sounds more polished.

### During Q&A:
- **Whoever is suggested can take the lead**, but anyone should feel free to add a supporting point.
- **Repeat the question** briefly before answering — "You're asking about..." — this buys thinking time and ensures everyone heard it.
- **One answer per question.** Don't have three people answer the same question unless someone adds a genuinely new point.
- **If you don't know the answer**, say: "That's an excellent question. Based on what we know from the case data..." and pivot to a related fact you're confident about.
- **End answers with the killer stat** when possible — it gives the judges something concrete to remember.
