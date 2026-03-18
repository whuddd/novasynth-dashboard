// ============================================================
// NovaSynth AI — Implementation Milestones (15+ milestones)
// ============================================================

export type MilestoneStatus = "not-started" | "in-progress" | "complete" | "at-risk";
export type PhaseId = 1 | 2 | 3 | 4;

export interface Milestone {
  id: string;
  phase: PhaseId;
  name: string;
  startMonth: number;
  endMonth: number;
  status: MilestoneStatus;
  owner: string;
  description: string;
  successCriteria: string[];
  dependencies: string[];
  risks: string[];
}

export interface Phase {
  id: PhaseId;
  name: string;
  title: string;
  startMonth: number;
  endMonth: number;
  color: string;
  bgColor: string;
  capex: string;
}

export const phases: Phase[] = [
  { id: 1, name: "Phase 1", title: "Foundation", startMonth: 1, endMonth: 6, color: "#60a5fa", bgColor: "rgba(96,165,250,0.1)", capex: "$6.5–8.5M" },
  { id: 2, name: "Phase 2", title: "First Cluster Live", startMonth: 7, endMonth: 12, color: "#22d3ee", bgColor: "rgba(34,211,238,0.1)", capex: "Operational" },
  { id: 3, name: "Phase 3", title: "Scale & Migrate", startMonth: 13, endMonth: 18, color: "#fbbf24", bgColor: "rgba(251,191,36,0.1)", capex: "$8–10M" },
  { id: 4, name: "Phase 4", title: "Optimize & Lock In", startMonth: 19, endMonth: 24, color: "#34d399", bgColor: "rgba(52,211,153,0.1)", capex: "Optimization" },
];

export interface DecisionGate {
  month: number;
  label: string;
  criteria: string[];
}

export const decisionGates: DecisionGate[] = [
  {
    month: 6,
    label: "Phase 1 → Phase 2 Gate",
    criteria: [
      "All 6 hires made and onboarded",
      "Colo contract signed, power and network provisioned",
      "≥150 H100 GPUs delivered and passing diagnostics",
      "Physical rack-and-stack complete",
      "SOC 2 Type I report in hand",
      "K8s cluster running synthetic workload at ≥90% GPU utilization",
    ],
  },
  {
    month: 12,
    label: "Phase 2 → Phase 3 Gate",
    criteria: [
      "Owned cluster utilization ≥75%",
      "SOC 2 Type II report received",
      "HIPAA compliance attestation complete",
      "No unresolved critical incidents from Phase 2",
      "Board approval for Phase 3 CapEx (~$8–10M)",
    ],
  },
];

export const milestones: Milestone[] = [
  // Phase 1: Foundation
  {
    id: "1-1",
    phase: 1,
    name: "Infrastructure Hiring",
    startMonth: 1,
    endMonth: 3,
    status: "not-started",
    owner: "VP Engineering",
    description: "Hire Director of Infrastructure, 2 Sr MLOps Engineers, 2 DC/Network Ops Engineers, 1 Security/Compliance Engineer. Director first (M1), rest M2-3.",
    successCriteria: ["All 6 FTEs hired and onboarded", "Director starts by end of Month 1", "Comp within Austin market bands ($140K–$260K)"],
    dependencies: [],
    risks: ["Competitive Austin market — NVIDIA, Tesla, Meta recruit same profiles", "Offer rejection rate >50% delays all downstream milestones"],
  },
  {
    id: "1-2",
    phase: 1,
    name: "Colocation Selection",
    startMonth: 1,
    endMonth: 2,
    status: "not-started",
    owner: "Director of Infrastructure",
    description: "Issue RFP to 3 Austin/Dallas facilities (CyrusOne, Equinix DA11, QTS Austin). Evaluate on power density ≥30kW/rack, ≥100Gbps uplinks, SOC 2 Type II, HIPAA eligible.",
    successCriteria: ["RFP issued by Day 14", "Site visits complete by M1.5", "Contract signed by end of Month 2"],
    dependencies: [],
    risks: ["Power density requirements may limit facility options", "Contract negotiation delays"],
  },
  {
    id: "1-3",
    phase: 1,
    name: "GPU Procurement",
    startMonth: 1,
    endMonth: 4,
    status: "not-started",
    owner: "Director of Infrastructure",
    description: "Procure 200 H100 SXM5 80GB GPUs. Split: 100 NVIDIA direct (6-9mo lead), 100 CoreWeave lease-to-own (immediate). Plus InfiniBand 400Gbps switches and 500TB NVMe storage.",
    successCriteria: ["PO issued by Day 30", "≥150 GPUs delivered by Month 5", "Networking and storage procured"],
    dependencies: [],
    risks: ["H100 lead times 6-18 months", "CoreWeave 15-25% cost premium", "Supply chain disruption"],
  },
  {
    id: "1-4",
    phase: 1,
    name: "Compliance Groundwork",
    startMonth: 2,
    endMonth: 5,
    status: "not-started",
    owner: "Security/Compliance Engineer",
    description: "Engage SOC 2 Type II auditor, complete HIPAA risk assessment per 45 CFR §164.308(a)(1), draft BAA template, implement technical safeguards (AES-256, TLS 1.3, RBAC, MFA).",
    successCriteria: ["SOC 2 Type I report by Month 6", "HIPAA risk assessment complete", "BAA template drafted for Healthcare clients"],
    dependencies: ["1-1"],
    risks: ["Auditor engagement delays", "Material findings in readiness assessment"],
  },
  {
    id: "1-5",
    phase: 1,
    name: "Architecture & Tooling Setup",
    startMonth: 3,
    endMonth: 6,
    status: "not-started",
    owner: "Sr MLOps Engineers",
    description: "Deploy K8s with NVIDIA GPU operator (staging), MLflow/W&B, GitOps pipeline (ArgoCD), observability stack (Prometheus + Grafana + DCGM), AWS Direct Connect / GCP Interconnect to colo.",
    successCriteria: ["K8s cluster running synthetic inference at ≥90% GPU utilization", "Monitoring dashboards operational", "Hybrid networking link tested"],
    dependencies: ["1-1", "1-2"],
    risks: ["Integration complexity between K8s and GPU scheduling", "Network latency between cloud and colo"],
  },
  // Phase 2: First Cluster Live
  {
    id: "2-1",
    phase: 2,
    name: "Production Workload Migration",
    startMonth: 7,
    endMonth: 9,
    status: "not-started",
    owner: "Director of Infrastructure",
    description: "Strangler fig approach — route new inference to owned cluster first. Start with Logistics clients (lowest compliance sensitivity, highest GPU utilization). Use NVIDIA Triton/vLLM as serving gateway.",
    successCriteria: ["30% of total inference GPU-hours on owned infra by Month 9", "Zero client-visible incidents", "SLA maintained ≥99.9%"],
    dependencies: ["1-3", "1-5"],
    risks: ["Migration introduces latency or reliability issues", "Workload characteristics differ from synthetic benchmarks"],
  },
  {
    id: "2-2",
    phase: 2,
    name: "Data Residency Pilots",
    startMonth: 9,
    endMonth: 12,
    status: "not-started",
    owner: "Security/Compliance Engineer",
    description: "Select 2 flagship clients (1 FS, 1 Healthcare) for controlled pilot. Dedicated tenant namespace on owned infra. Demonstrate data never leaves colo, audit logs retained, access controls enforced.",
    successCriteria: ["Written attestation from client security teams", "Data residency proof points documented", "Zero compliance incidents"],
    dependencies: ["2-1", "1-4"],
    risks: ["Client security teams require extended review cycles", "Tenant isolation gaps found in audit"],
  },
  {
    id: "2-3",
    phase: 2,
    name: "Performance Benchmarking",
    startMonth: 10,
    endMonth: 12,
    status: "not-started",
    owner: "Sr MLOps Engineers",
    description: "Head-to-head benchmarks: owned H100 cluster vs AWS p4d.24xlarge vs GCP a2-megagpu-16g. Measure tokens/sec/GPU, first-token latency (p50/p95/p99), batch throughput, cost per 1M tokens.",
    successCriteria: ["20-35% better cost-per-token on owned vs cloud", "Benchmark results documented for sales collateral", "Performance meets SynthCore SLA requirements"],
    dependencies: ["2-1"],
    risks: ["Cloud providers may offer promotional pricing during benchmark period"],
  },
  // Phase 3: Scale & Migrate
  {
    id: "3-1",
    phase: 3,
    name: "GPU Expansion",
    startMonth: 13,
    endMonth: 16,
    status: "not-started",
    owner: "Director of Infrastructure",
    description: "Procure 300-500 additional H100 GPUs (ordered in Month 10 for lead time). Expand K8s cluster, implement multi-tenant hardware isolation for FS + Healthcare.",
    successCriteria: ["500-700 total GPUs operational", "Multi-tenant isolation validated", "K8s cluster scaled successfully"],
    dependencies: ["2-1", "2-2"],
    risks: ["GPU supply chain delays", "K8s scaling issues at 500+ GPU count"],
  },
  {
    id: "3-2",
    phase: 3,
    name: "FS + Healthcare Migration",
    startMonth: 14,
    endMonth: 18,
    status: "not-started",
    owner: "Director of Infrastructure",
    description: "With SOC 2 Type II + HIPAA in place, systematically migrate regulated clients. Priority: Healthcare first (HIPAA satisfied), then Financial Services (SOC 2 + jurisdictional control). Target: cloud ≤40% by M18.",
    successCriteria: ["All FS clients on owned infra", "All Healthcare clients on owned infra", "Cloud share ≤40% of GPU-hours"],
    dependencies: ["1-4", "3-1"],
    risks: ["Client migration disruption", "Compliance gap found mid-migration"],
  },
  {
    id: "3-3",
    phase: 3,
    name: "Gross Margin Recovery",
    startMonth: 13,
    endMonth: 18,
    status: "not-started",
    owner: "CFO",
    description: "Track monthly realized GM vs 58% baseline. Target: 4-6 pts GM recovery by Month 18. If not recovering, conduct cost audit for unexpected colo overhead or underutilization.",
    successCriteria: ["GM trending toward 63-65% range", "Cost-per-token declining month-over-month", "Board updated on trajectory"],
    dependencies: ["3-2"],
    risks: ["Revenue growth slower than projected", "Hidden costs in colo operations"],
  },
  // Phase 4: Optimize & Lock In
  {
    id: "4-1",
    phase: 4,
    name: "Cloud Contract Renegotiation",
    startMonth: 19,
    endMonth: 21,
    status: "not-started",
    owner: "VP Engineering + CFO",
    description: "With 60% on owned infra, negotiate: exit CUD contracts or renegotiate to burst-only pricing. Eliminate egress fees, reduce committed spend baseline, secure GPU spot pricing for burst.",
    successCriteria: ["Cloud contracts restructured to burst-only", "Egress fees eliminated or reduced 50%+", "No vendor lock-in risk"],
    dependencies: ["3-2"],
    risks: ["Cloud vendors retaliate by removing preferred pricing", "CUD exit penalties"],
  },
  {
    id: "4-2",
    phase: 4,
    name: "GPU Performance Optimization",
    startMonth: 19,
    endMonth: 24,
    status: "not-started",
    owner: "Sr MLOps Engineers",
    description: "Implement MIG partitioning for smaller inference tasks. Evaluate FP8 quantization (40-50% memory reduction). Implement continuous batching + KV cache optimization in vLLM. Target: 30-40% throughput improvement.",
    successCriteria: ["MIG partitioning deployed for applicable workloads", "Throughput improved 30%+ without additional hardware", "GPU utilization 85-95% average"],
    dependencies: ["3-1"],
    risks: ["Quantization degrades model quality for sensitive workloads", "MIG overhead for small partition sizes"],
  },
  {
    id: "4-3",
    phase: 4,
    name: "Series D Infrastructure Thesis",
    startMonth: 22,
    endMonth: 24,
    status: "not-started",
    owner: "CEO + CFO",
    description: "Prepare infrastructure narrative for Series D. Key metrics: cost-per-token improvement, GM recovery, data residency wins, GPU utilization. Evaluate 1,000+ GPU expansion or second geographic cluster.",
    successCriteria: ["Series D infrastructure deck ready", "GM target 68-72% achieved", "Decision on next-gen GPU timing (Blackwell)"],
    dependencies: ["4-1", "4-2", "3-3"],
    risks: ["Market conditions delay Series D", "Blackwell transition timing uncertainty"],
  },
];
