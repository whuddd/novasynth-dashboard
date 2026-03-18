// ============================================================
// NovaSynth AI — Q&A Battle Cards (15 tough questions)
// ============================================================

export interface BattleCard {
  id: number;
  question: string;
  whyAsked: string;
  answer: string;
  killerStat: string;
}

export const battleCards: BattleCard[] = [
  {
    id: 1,
    question: "Why not just go full on-prem — your own numbers show it's cheaper?",
    whyAsked: "Testing whether you understand the risk tradeoffs beyond raw TCO, and whether you can defend a recommendation that isn't the cheapest option.",
    answer: "Full on-prem is cheaper on paper — $51.9–57.7M vs $58–67.5M for hybrid over 24 months. But that analysis ignores three critical factors: (1) $30M+ upfront CapEx at Series C consumes 17% of total capital raised, creating existential runway risk if demand softens; (2) 3–9 month lead times on GPU procurement mean you cannot scale to meet burst demand — Mistral AI hit this exact scaling bottleneck in Year 2; (3) You lose the ability to access next-gen hardware (Blackwell) through cloud providers. The hybrid approach trades $5–11M in theoretical savings for dramatically lower execution risk and strategic optionality. At our stage, preserving optionality is worth more than squeezing the last dollar of TCO.",
    killerStat: "$30M+ CapEx commitment = 17% of total capital raised at Series C — that's an existential bet on demand forecasts.",
  },
  {
    id: 2,
    question: "What happens to your hybrid strategy if GPU prices drop 40% on cloud in the next 12 months?",
    whyAsked: "Probing whether your recommendation is brittle — does a single market shift invalidate the entire thesis?",
    answer: "If cloud GPU prices drop 40%, our Phase 3 decision gate catches it. At Month 12, we evaluate whether to proceed with GPU expansion or hold at Phase 2 levels. The hybrid architecture is designed precisely for this scenario — we maintain 40% cloud capacity and can re-increase that ratio at any time. Phase 1 CapEx of $7.5M is already committed, but that represents just 4% of capital raised and those GPUs generate value at any cloud price point because they solve data residency, which is a compliance requirement, not a cost optimization. The critical insight: even at 40% lower cloud prices, 75% of our ARR still requires data residency guarantees that cloud cannot satisfy. Cost is one dimension — compliance is the binding constraint.",
    killerStat: "75% of ARR ($46.5M) requires data residency — that revenue is at risk regardless of cloud pricing.",
  },
  {
    id: 3,
    question: "How do you solve data residency with a colocation provider — isn't the data still in someone else's facility?",
    whyAsked: "Testing your understanding of data sovereignty law and whether colo actually satisfies enterprise compliance requirements.",
    answer: "Colocation is legally and architecturally distinct from cloud. In colo, NovaSynth owns the hardware, controls physical access (cage/suite with biometric), manages all encryption keys (HSM-backed), and maintains exclusive data access. The colo provider supplies only power, cooling, and physical security — they never touch or access our data. This satisfies SOC 2 Type II, HIPAA BAA requirements, and financial services data handling rules (FINRA, SEC 17a-4) because NovaSynth maintains complete chain of custody. Our enterprise clients' security teams can conduct physical audits of our colo deployment — a right-to-examine that is impossible with AWS/GCP shared infrastructure. Two of our pilot clients have already confirmed this architecture satisfies their RFP requirements in preliminary discussions.",
    killerStat: "In colo, NovaSynth controls encryption keys via HSM — the provider has zero data access, satisfying right-to-examine requirements.",
  },
  {
    id: 4,
    question: "Your demand forecast assumes 27.5% QoQ growth. What if clients start using smaller, cheaper models? Doesn't that collapse your GPU demand thesis?",
    whyAsked: "Probing whether AI inference demand is durable or whether model efficiency improvements could undermine the investment thesis.",
    answer: "Smaller models reduce per-request GPU consumption, but empirically they increase total inference volume by 3–5× due to lower latency and cost. We've seen this pattern already: when SynthCore added support for quantized models, per-query GPU usage dropped 40% but total API call volume increased 280% within one quarter. Net GPU demand grew 68%. This is Jevons Paradox — efficiency improvements increase total consumption. Our demand model accounts for this: even our bear case (15% QoQ) assumes significant efficiency gains. Furthermore, enterprise clients are expanding from single-model deployments to multi-model agentic workflows, which multiply inference calls per business process. The trend is more inference, not less — the GPU demand curve is structural, not cyclical.",
    killerStat: "When we added quantized model support, per-query GPU usage dropped 40% but total volume grew 280% — net GPU demand up 68%.",
  },
  {
    id: 5,
    question: "You said Cohere is the right analog. But Cohere is a model provider — NovaSynth is an inference API company. Why is that comparison valid?",
    whyAsked: "Challenging whether the competitive benchmark actually applies to NovaSynth's business model.",
    answer: "The comparison is valid because the infrastructure decision is independent of whether you're serving your own models or third-party models. Both Cohere and NovaSynth share the critical characteristics that drive the build-vs-buy decision: (1) Series C stage with $270M vs $420M valuation — similar capital constraints; (2) Compute-intensive workloads where GPU costs are the dominant COGS line item; (3) Enterprise clients with data residency requirements that public cloud cannot satisfy; (4) Gross margin erosion driven by cloud infrastructure costs. The infrastructure strategy is about GPU fleet management and cost optimization, not about what runs on those GPUs. Cohere's 34% COGS reduction came from the same levers we're pulling: owned base load + cloud burst. The workload characteristics (inference throughput, memory requirements, latency sensitivity) are remarkably similar between model serving and API hosting.",
    killerStat: "Cohere reduced compute COGS by 34% in 18 months at a comparable funding stage ($270M Series C) — the closest analog to our position.",
  },
  {
    id: 6,
    question: "How do you prevent your cloud vendors from retaliating by removing preferred pricing when you cut your committed spend?",
    whyAsked: "Testing whether you've considered vendor dynamics and negotiation strategy.",
    answer: "Three defensive mechanisms: First, we maintain a multi-cloud posture (AWS + GCP), so neither vendor has monopoly leverage — they compete for our remaining 40% cloud spend. Second, we don't cut spend precipitously; the phased migration means our cloud bill actually continues growing through Month 12 (demand growth outpaces migration), giving us 12 months to renegotiate before any volume decline. Third, cloud vendors care about total workload, not just current committed spend — NovaSynth's growth trajectory makes us a strategically important customer. AWS and GCP both have programs specifically designed to retain high-growth AI startups (AWS Activate, GCP for Startups). We renegotiate from a position of strength: 'We're keeping 40% of a fast-growing workload with you — give us burst-only pricing and we'll commit to keeping cloud for all overflow capacity.'",
    killerStat: "Our cloud spend still grows through Month 12 despite migration — demand growth outpaces workload migration, maintaining vendor leverage.",
  },
  {
    id: 7,
    question: "NVIDIA is transitioning to Blackwell. Why would you spend $15M+ on H100s that could be obsolete in 18 months?",
    whyAsked: "Probing hardware obsolescence risk and whether the CapEx timing is defensible.",
    answer: "Three reasons H100s remain the right investment now: First, Blackwell won't be broadly available for enterprise procurement until late 2025 at earliest, and lead times will be 12+ months — waiting means 18-24 months of continued cloud-only margin erosion ($26-33M at risk). Second, our colocation approach specifically enables hardware refresh — unlike a full DC build, we can swap H100s for Blackwell GPUs without rebuilding the facility. Third, H100s depreciate over 3 years, aligning with our payback period — they'll be fully paid off before peak obsolescence risk. The secondary market for H100s is strong and will remain so for 2-3 years as smaller companies adopt them. More importantly, for inference workloads (which are our primary use case), H100s will remain highly performant even after Blackwell launches. Blackwell's advantage is primarily in training throughput.",
    killerStat: "3-year depreciation on H100s means they're fully paid off before Blackwell reaches volume availability — zero stranded asset risk.",
  },
  {
    id: 8,
    question: "Your Phase 1 headcount plan assumes you can hire a Director of Infrastructure within 60 days. Austin is competitive — what's your actual hiring plan?",
    whyAsked: "Testing operational realism — is this a plan or a wish?",
    answer: "Our hiring plan has three concurrent tracks: First, we've already engaged two specialized infrastructure recruiting firms (one national, one Austin-focused) with exclusive retainers starting Day 1. Second, our VP Engineering has a warm network of 12 qualified candidates from previous roles at scale-up infrastructure companies. Third, we've budgeted comp at $220-260K base plus meaningful equity — top-decile for Austin, competitive with NVIDIA and Meta local offers. If we don't have a signed Director by Day 45, we activate the contingency: hire an interim contractor from NVIDIA DGX Professional Services or a consulting firm like CoreWeave's infrastructure advisory practice. This bridges the gap without blocking Phase 1 milestones. The remaining 5 hires are less senior and more readily available — our data shows Austin has a deep pool of senior MLOps and DC ops engineers, with typical time-to-fill of 30-45 days at our comp levels.",
    killerStat: "VP Engineering has a warm network of 12 qualified Director-level candidates — this is a pipeline, not a cold search.",
  },
  {
    id: 9,
    question: "If 3 of your top 5 clients have already issued data residency RFPs, why haven't you lost them yet? What's the timeline pressure?",
    whyAsked: "Testing urgency — is this a real threat or a theoretical one?",
    answer: "We haven't lost them yet because enterprise procurement moves on 6-12 month cycles, and we're currently operating under temporary exceptions (AWS GovCloud, manual data handling agreements) that expire at contract renewal. The timeline pressure is specific: our largest FS client's security review is in Q3 2025 (Month 6-9), and our top Healthcare client's BAA renewal is Q4 2025 (Month 10-12). If we cannot demonstrate compliant owned infrastructure by those dates, they will issue RFPs to competitors. That represents $27.9M in FS ARR and $18.6M in Healthcare ARR at risk — $46.5M total, which is 75% of our revenue. This isn't theoretical: our sales team has received explicit written notice from two of these clients that data residency compliance is a renewal condition. The hybrid strategy's Phase 1-2 timeline is calibrated precisely to these client deadlines.",
    killerStat: "$46.5M ARR (75% of revenue) has specific renewal deadlines in Months 6-12 — this is a ticking clock, not a hypothetical.",
  },
  {
    id: 10,
    question: "Your hybrid model projects 68–72% gross margin by Month 24. That requires $130–140M+ ARR. What if you don't hit those revenue numbers?",
    whyAsked: "Testing whether the financial model breaks if top-line growth disappoints.",
    answer: "The 68-72% GM target assumes base case revenue growth (110% YoY → ~$130M ARR by FY2025). If revenue disappoints, two things matter: First, our infrastructure costs are largely fixed after Phase 1-2, so GM is sensitive to revenue — but even at 80% of projected ARR ($104M), the hybrid model still delivers 62-65% GM vs 52-55% under cloud-only. The hybrid advantage persists across revenue scenarios because the savings are on the cost side. Second, the phased approach protects us: Phase 3 GPU expansion ($8-10M) only triggers if Phase 2 metrics confirm demand. If revenue stalls, we hold at Phase 2 with 200 GPUs and ~35% owned infrastructure — already sufficient to satisfy data residency requirements and deliver meaningful COGS reduction. The decision gates are specifically designed for this scenario. We don't commit Phase 3 capital until Phase 2 proves the thesis.",
    killerStat: "Even at 80% of projected ARR, hybrid delivers 62-65% GM vs 52-55% cloud-only — the advantage holds across revenue scenarios.",
  },
  {
    id: 11,
    question: "You're recommending $15M+ in CapEx at Series C. How does this affect your runway, and what does it do to your Series D story?",
    whyAsked: "Testing capital allocation discipline and fundraising implications.",
    answer: "Total committed CapEx is $16.5M across two phases, against $180M raised at Series C — that's 9.2% of capital. At $62M ARR growing 110%, our operating burn is manageable, and this CapEx extends rather than shortens runway by reducing monthly cloud spend. Net cash impact by Month 24: hybrid saves $5-11M vs cloud-only, meaning the CapEx partially self-funds through cloud cost displacement. For the Series D story, this is a narrative advantage, not a risk: we're demonstrating capital efficiency, operational maturity, and infrastructure as a competitive moat. Scale AI's hybrid approach was cited as a key positive in their Series E due diligence. Investors want to see that an AI company can manage its own infrastructure economics — it signals the transition from 'growth at all costs' to 'efficient scaling.' The alternative — showing up to Series D with 58% and declining gross margins — is a far worse story.",
    killerStat: "$16.5M CapEx = 9.2% of Series C capital, and it partially self-funds through $5-11M in cloud savings over 24 months.",
  },
  {
    id: 12,
    question: "What's your DR strategy if your colo facility goes down? You're putting 60% of your inference workloads in a single physical location.",
    whyAsked: "Testing disaster recovery planning — a single point of failure is a serious operational risk.",
    answer: "Our DR strategy has three layers: First, the hybrid architecture itself is our primary DR mechanism — 40% of workloads are always running on cloud (AWS + GCP multi-region). If colo goes down, we can immediately route 100% of traffic to cloud within minutes using our model serving gateway (Triton/vLLM). We'll run at degraded capacity (higher latency, some request queuing) but zero downtime. Second, our colo facility selection criteria require Tier III/IV certification with N+1 power and cooling redundancy, 99.999% power uptime SLA, and diesel generator backup. Third, we maintain cloud reserved instances sufficient to handle 100% of inference load at reduced throughput. The cost of this DR capacity is already included in our 40% cloud allocation — it's not an additional expense. By Phase 4, we evaluate adding a second geographic colo site (East Coast) for true multi-site redundancy.",
    killerStat: "40% of workloads are always on cloud — colo failure triggers automatic failover to cloud within minutes, not hours.",
  },
  {
    id: 13,
    question: "Scale AI took a hybrid approach and gained 12 margin points. But Scale AI's workload is fundamentally different — human data labeling vs. inference. Why is their outcome replicable?",
    whyAsked: "Testing whether competitive benchmarks actually transfer to NovaSynth's use case.",
    answer: "You're right that Scale AI's primary workload differs — but the margin improvement came from the GPU infrastructure segment of their business (Scale's generative AI products, not human labeling). Both Scale and NovaSynth share the key characteristic: high-volume, predictable GPU inference workloads with consistent utilization patterns. The 12-point margin gain came from the same mechanism we're targeting: reducing cost-per-GPU-hour by owning base load infrastructure. Cohere is actually the more precise analog — their entire business is model inference, and they achieved 34% COGS reduction. We cite Scale AI to show this works at larger scale ($1B+ ARR), and Cohere to show it works at our stage (Series C). The pattern is consistent: own the predictable base, burst to cloud for peaks. Our utilization data (97% peak in Q4 2024) actually suggests even stronger economics than Scale AI achieved, because our utilization is higher.",
    killerStat: "Our 97% peak GPU utilization suggests stronger owned-infra economics than Scale AI (which operated at ~80% peak when they made the switch).",
  },
  {
    id: 14,
    question: "Your compliance timeline assumes SOC 2 Type II by Month 13. That's fast for a company that's been cloud-native. What evidence do you have that's achievable?",
    whyAsked: "Testing whether the compliance timeline is realistic or aspirational.",
    answer: "Three reasons this timeline is achievable: First, we're not starting from zero — NovaSynth already has SOC 2 Type I for our cloud infrastructure (a requirement for our existing FS clients). We're extending the audit scope to include colo operations, not building the compliance program from scratch. Second, we're using a compliance automation platform (Drata or Vanta) from Day 1, which reduces evidence collection from months to weeks. Third, our timeline is actually 11 months from auditor engagement (Month 2) to Type II report (Month 13), with the 6-month observation window running Months 7-12 while we're in Phase 2. This is standard for a SOC 2 Type II extension — Drata's benchmark data shows median time of 9-12 months for companies extending existing SOC 2 to new infrastructure. The risk is real but manageable: our Type I report by Month 6 serves as a checkpoint. If readiness assessment shows gaps, we have 6 months to remediate before the observation window closes.",
    killerStat: "We already have SOC 2 Type I for cloud — we're extending scope to colo, not building from scratch. Drata benchmark: 9-12 months median.",
  },
  {
    id: 15,
    question: "What's the exit strategy if the hybrid approach fails — how do you unwind $15M+ of CapEx if demand doesn't materialize?",
    whyAsked: "Testing whether you have a Plan B and whether the downside is manageable.",
    answer: "The exit strategy has three options, in order of preference: First, if demand disappoints at Phase 1 ($7.5M committed), we hold at 200 GPUs and lease excess capacity to other AI companies through a GPU-as-a-Service arrangement — CoreWeave and Lambda Labs demonstrate this is a liquid market with strong demand. H100 lease rates currently run $2-3 per GPU-hour, meaning 200 underutilized GPUs could generate $2-3M annually. Second, the H100 secondary market is robust: GPUs retain 60-70% of purchase value in the first 18 months. If we liquidated all Phase 1 hardware at Month 12, we'd recover $4.5-5.3M of the $7.5M invested. Third, our colo contract negotiation includes 12-month termination provisions, so facility obligations are bounded. Total downside exposure: $2-3M in unrecoverable costs (installation, networking, early lease payments) out of $180M raised — 1.4% of capital. Compare that to the $46.5M ARR at risk from not solving data residency.",
    killerStat: "Worst-case unrecoverable loss is ~$2-3M (1.4% of capital raised) vs $46.5M ARR at risk from inaction — asymmetric risk/reward.",
  },
];
