// ============================================================
// NovaSynth AI — Comprehensive Risk Register (6 risks)
// ============================================================

export interface Risk {
  id: string;
  name: string;
  description: string;
  likelihood: number; // 1-5
  impact: number;     // 1-5
  score: number;      // likelihood × impact
  earlyWarnings: string[];
  primaryMitigation: string;
  contingency: string;
  residualRisk: string;
  postMitigationLikelihood: number;
  postMitigationImpact: number;
}

export const risks: Risk[] = [
  {
    id: "gpu-supply",
    name: "GPU Supply Chain Disruption",
    description: "H100 lead times from NVIDIA have ranged 6–18 months. CoreWeave, Lambda Labs, and secondary market brokers can serve as alternatives at 15–25% cost premiums. If Phase 1 GPUs are delayed beyond Month 5, Phase 2 migration cannot begin by Month 7, compressing the entire 24-month plan.",
    likelihood: 4,
    impact: 5,
    score: 20,
    earlyWarnings: [
      "NVIDIA quarterly earnings flagging supply constraints",
      "Lead time quotes extending beyond 5 months",
      "Hyperscaler GPU purchases crowding out enterprise buyers",
    ],
    primaryMitigation: "Split procurement: 100 NVIDIA direct + 100 CoreWeave lease-to-own. Pre-order in Month 1 before facility selection. Maintain secondary market broker relationships.",
    contingency: "If delayed >3 months: extend cloud reserved instances, defer Phase 2 start, re-baseline 24-month plan to 30-month.",
    residualRisk: "2–4 week delivery variance remains; budget 15% cost premium for alternative sourcing.",
    postMitigationLikelihood: 2,
    postMitigationImpact: 3,
  },
  {
    id: "demand-shortfall",
    name: "Demand Growth Shortfall (Bear Case)",
    description: "If QoQ demand growth falls to 15% (bear case), NovaSynth's owned GPU cluster reaches only ~50–60% utilization by Month 18. At that utilization, cost-per-GPU-hour on owned infra rises to ~$4.50–5.00 vs cloud's ~$3.80–4.20 — hybrid economics flip negative.",
    likelihood: 3,
    impact: 3,
    score: 9,
    earlyWarnings: [
      "Sales pipeline coverage ratio drops below 3×",
      "Enterprise deal cycles extend beyond 90 days",
      "Net revenue retention declining below 115%",
    ],
    primaryMitigation: "Decision gates at each phase allow course correction. Phase 1 CapEx limited to $6.5–8.5M. Cloud burst capacity maintained for upside flexibility.",
    contingency: "Sell or lease excess GPU capacity to other AI companies. Convert owned GPUs to training workloads. Slow Phase 3 expansion.",
    residualRisk: "Phase 1 CapEx ($7M) is committed — represents ~4% of $180M raised.",
    postMitigationLikelihood: 2,
    postMitigationImpact: 2,
  },
  {
    id: "talent-gap",
    name: "MLOps Talent Acquisition Failure",
    description: "Austin tech market is competitive for GPU infrastructure talent. NVIDIA, Tesla, Apple, and Meta all have Austin offices recruiting the same profiles. Failure to hire Director of Infrastructure by Month 3 delays all downstream milestones 1:1.",
    likelihood: 3,
    impact: 4,
    score: 12,
    earlyWarnings: [
      "Offer rejection rate >50%",
      "Time-to-fill for Director role exceeds 60 days",
      "Candidate counteroffer rates above 80%",
    ],
    primaryMitigation: "Engage 2 specialized recruiters on Day 1. Offer competitive comp ($220–260K base + meaningful equity). Consider remote-first for non-DC roles to expand talent pool.",
    contingency: "Hire interim contractor with GPU cluster experience. Engage consulting firm (e.g., NVIDIA DGX Cloud Professional Services) for initial architecture.",
    residualRisk: "1–2 month hiring delay likely; plan has 1-month buffer built into Phase 1 timeline.",
    postMitigationLikelihood: 2,
    postMitigationImpact: 3,
  },
  {
    id: "hw-obsolescence",
    name: "Hardware Obsolescence (Blackwell Transition)",
    description: "NVIDIA's Blackwell architecture (B100/B200) offers 4–5× inference throughput over H100 at similar power. If Blackwell becomes broadly available in 2025–2026, NovaSynth's H100 investment may underperform cloud providers offering Blackwell on-demand.",
    likelihood: 2,
    impact: 4,
    score: 8,
    earlyWarnings: [
      "NVIDIA Blackwell availability announcements",
      "Cloud providers listing B100 instances at competitive pricing",
      "Competitors benchmarking against Blackwell",
    ],
    primaryMitigation: "Colocation (vs owned DC) allows hardware swap-in without facility rebuild. 3-year depreciation means H100s paid off before peak obsolescence risk. 40% cloud capacity maintained for next-gen hardware access.",
    contingency: "Accelerate H100 depreciation to 2 years. Negotiate Blackwell upgrade program with NVIDIA. Sell H100s on secondary market (retain 60–70% value in first 18 months).",
    residualRisk: "H100s remain performant for inference workloads even after Blackwell launch — not obsolete, just not cutting-edge.",
    postMitigationLikelihood: 2,
    postMitigationImpact: 2,
  },
  {
    id: "compliance-failure",
    name: "SOC 2 Type II Audit Failure",
    description: "If NovaSynth fails or significantly delays SOC 2 Type II, Financial Services and Healthcare client migrations cannot proceed. This strands Phase 3 CapEx and defeats the primary strategic rationale for hybrid.",
    likelihood: 2,
    impact: 5,
    score: 10,
    earlyWarnings: [
      "SOC 2 readiness assessment scoring below 70% on CC6/CC7",
      "Material exceptions in Type I report",
      "HIPAA risk assessment identifying high-risk gaps",
    ],
    primaryMitigation: "Engage auditor early (Month 2). Use Drata/Vanta for continuous compliance monitoring. Hire dedicated Security/Compliance Engineer. Type I report by Month 6 validates readiness.",
    contingency: "If Type II delayed: hold at Phase 2, extend cloud for regulated clients, commission remediation sprint with external consultants.",
    residualRisk: "Minor audit findings are common and addressable; material failure is unlikely with proper preparation.",
    postMitigationLikelihood: 1,
    postMitigationImpact: 4,
  },
  {
    id: "cloud-pricing",
    name: "Cloud Vendor Pricing Change",
    description: "AWS or GCP could reduce GPU instance pricing (competing with Oracle, Azure, CoreWeave), temporarily making cloud-only more attractive. Alternatively, they could increase prices when NovaSynth reduces committed spend, losing volume discount tiers.",
    likelihood: 2,
    impact: 3,
    score: 6,
    earlyWarnings: [
      "Competitor cloud pricing announcements",
      "AWS/GCP promotional GPU pricing campaigns",
      "NovaSynth losing volume discount tier notifications",
    ],
    primaryMitigation: "Hybrid maintains cloud optionality — can re-increase cloud allocation if economics shift. Multi-cloud (AWS + GCP) prevents single-vendor pricing dependency.",
    contingency: "Renegotiate cloud contracts before Phase 4. If cloud drops 40%+, slow Phase 3 expansion and re-evaluate hybrid split at next decision gate.",
    residualRisk: "Historical trend is GPU cloud pricing increasing, not decreasing. A 40% drop would require fundamental market shift.",
    postMitigationLikelihood: 2,
    postMitigationImpact: 2,
  },
];
