const POSTS = [
  {
    id: "governance-framework",
    title: "The AI Governance Framework: What 'Good' Looks Like",
    altTitles: "Governing AI without a policy on a shelf",
    cat: "AI Governance",
    date: "Dec 2026",
    img: "assets/blog-governance.png",
    excerpt: "A governance framework only earns its keep if it changes decisions, resource allocation and accountability. Here is what good looks like.",
    teaser: "Most AI governance frameworks fail for one reason: they live on a shelf. The test of a useful framework is whether it changes decisions. Here is what good looks like.",
    body: `<p>Every risk function I have worked in has the same instinct: build a policy, get sign-off, file it. The problem is that AI does not behave like a new regulation or a new product. It behaves like an organisational capability that is embedded in daily work, and it needs a framework that can keep pace with that. This post is about what a genuinely useful AI governance framework looks like — and what it does not.</p>

<h3>Why existing frameworks are necessary but not sufficient</h3>
<p>Model risk, data risk and technology risk frameworks were built for artefacts that are comparatively stable. AI is neither. It is non-deterministic, its performance degrades as data drifts, it is increasingly embedded in third-party products, and its outputs are used in decisions that carry real consequences. Reusing the old frameworks wholesale would therefore miss the specifics — but ignoring them would be wrong too. The right posture is to build on them, not replace them.</p>

<h3>The building blocks</h3>
<p>A workable framework has six components. First, <strong>principles and policy</strong>: a short, testable set of principles — accountability, transparency, fairness, reliability, human oversight — that the business can actually reference. Second, an <strong>AI inventory and use-case register</strong>: a living list of every AI system in use, including third-party and embedded tools. Third, <strong>risk-tiering and materiality assessment</strong>: a consistent way to classify use cases by the consequences of failure. Fourth, <strong>clear accountability</strong>: named ownership at the Board, executive, first, second and third lines, using the Three Lines model. Fifth, <strong>governance forums</strong>: regular, decision-capable venues for material AI use cases. Sixth, <strong>lifecycle stage gates</strong>: defined points at which a use case is assessed before it proceeds.</p>

<h3>Proportionality, not blanket rules</h3>
<p>The biggest failure mode is applying the same rigour to a low-risk internal tool and to a customer-facing credit model. Proportionality is not a compromise — it is the point. Low-risk use cases should be fast-tracked with lightweight approval and monitoring; high-risk ones should require independent challenge and formal sign-off. A framework that slows down everything is a framework that gets bypassed.</p>

<h3>Governing third-party and embedded AI</h3>
<p>Much of the AI in a modern enterprise never appears in an in-house register. It arrives through vendor tools, copilots, SaaS features and embedded platforms. The framework must cover these, including contractual controls, vendor due diligence and a clear view of what the business is actually relying on. Ignoring this is how "shadow AI" grows — not because people are reckless, but because the framework does not see it.</p>

<h3>Common pitfalls</h3>
<ul>
  <li><strong>Policy on a shelf.</strong> A document that is never referenced is a document that does not exist.</li>
  <li><strong>Unclear ownership.</strong> If no one is accountable for a decision, everyone is accountable for nothing.</li>
  <li><strong>Governance that blocks innovation.</strong> Over-rigid frameworks push people to work around them.</li>
  <li><strong>Ignoring shadow AI.</strong> Unregistered tools are the most ungoverned and the most consequential.</li>
</ul>

<h3>Where to start</h3>
<ul>
  <li>Inventory every AI use case, including third-party tools.</li>
  <li>Assign a named owner and a named risk owner for each material use case.</li>
  <li>Define tiering criteria and a simple approval path for low-risk use cases.</li>
  <li>Establish a forum that actually meets and actually decides.</li>
  <li>Test the framework against a real use case before rollout.</li>
</ul>

<p>Frameworks set the direction; risk sets the pace. The next post in this series looks at what AI risk actually means — what is genuinely different, how to assess it, and how to tier it in practice.</p>

<h3>Key takeaways</h3>
<ul>
  <li>Frameworks earn their keep by changing decisions, not by existing.</li>
  <li>Reuse existing model, data and technology risk frameworks as a foundation — do not replace them.</li>
  <li>Proportionality is the point: low-risk use cases should be fast-tracked.</li>
  <li>Govern third-party and embedded AI, not just in-house models.</li>
  <li>A framework that is not used is a framework that does not exist.</li>
</ul>

<p><strong>References</strong> — NIST AI Risk Management Framework 1.0 and Generative AI Profile [VERIFY current versions]; ISO/IEC 42001 (AI management systems); ISO/IEC 23894 (AI risk management); OECD AI Principles; Australia's AI Ethics Principles; APRA CPS 230 and CPS 234; ASIC Report 798 [VERIFY]; Three Lines model (IIA).</p>

<p class="disclaimer">Views expressed are my own and do not represent those of my employer.</p>`
  },
  {
    id: "risk-management",
    title: "AI Risk: What Is Genuinely Different",
    altTitles: "AI risk is not just more of the same",
    cat: "AI Risk Management",
    date: "Nov 2026",
    img: "assets/blog-risk.png",
    excerpt: "AI risk is structurally different from traditional risk. Here is what makes it different, how to assess it, and how to tier it in practice.",
    teaser: "AI risk is not just more of the same. It is non-deterministic, data-dependent and capable of changing behaviour after deployment. Here is how to assess it.",
    body: `<p>Most risk functions have been through this before: a new technology arrives, and the default response is to map it onto the frameworks that already exist. With AI, that response fails — not because the frameworks are wrong, but because AI is not just a new technology. It is a new kind of organisational capability, and it behaves differently from anything we have governed before.</p>

<h3>What makes AI risk different</h3>
<p><strong>Opacity</strong> — the reasoning behind a model's output is not fully transparent, which makes it harder to validate and to explain. <strong>Non-determinism</strong> — the same input can produce different outputs, so risk cannot be expressed as a single stable number. <strong>Scale</strong> — a model can be deployed to millions of users in a single release. <strong>Speed of change</strong> — models drift, are retrained, and are replaced far faster than traditional systems. <strong>Data dependency</strong> — the quality, lineage and privacy of the training data is a first-order risk, not a detail. And in generative and agentic AI, <strong>emergent behaviour</strong> — capabilities that appear that were not explicitly designed in.</p>

<h3>A practical risk taxonomy</h3>
<p>Rather than treating AI risk as a single category, it helps to break it down:</p>
<ul>
  <li><strong>Model performance and drift</strong> — accuracy, reliability and degradation over time.</li>
  <li><strong>Data quality, lineage and privacy</strong> — biased or contaminated training data, privacy leakage.</li>
  <li><strong>Bias and fairness</strong> — unfair customer outcomes or discriminatory treatment.</li>
  <li><strong>Explainability and transparency</strong> — the inability to explain a decision.</li>
  <li><strong>Security</strong> — prompt injection, data leakage, model poisoning.</li>
  <li><strong>Third-party and concentration risk</strong> — dependence on external providers and platforms.</li>
  <li><strong>Operational resilience</strong> — the model failing in a way that degrades critical operations.</li>
  <li><strong>Legal, regulatory and IP</strong> — misuse of data or outputs, breach of obligations.</li>
  <li><strong>Conduct and reputational risk</strong> — how the organisation is seen when something goes wrong.</li>
  <li><strong>Generative and agentic-specific risks</strong> — hallucination, over-reliance and autonomous action.</li>
</ul>

<h3>Linking AI risk to existing non-financial risk categories</h3>
<p>AI risk does not sit in a silo. It maps onto existing non-financial risk categories — conduct, resilience, data, model risk, legal — and should be assessed through them, with AI-specific factors layered on top. A model that fails unpredictably is a resilience issue; a model that treats customers unfairly is a conduct issue; a model that leaks data is an information security issue. Segregating AI risk creates the illusion of clarity while actually obscuring it.</p>

<h3>Assessing and tiering use cases</h3>
<p>A practical inherent-risk assessment looks at five factors: <strong>customer impact</strong> — how much damage does a failure cause? <strong>Autonomy</strong> — does the system act without human approval? <strong>Decision materiality</strong> — does the system make or influence decisions? <strong>Data sensitivity</strong> — does it handle personal, confidential or regulated data? <strong>Reversibility</strong> — can a decision be undone? High scores on customer impact and decision materiality, combined with low reversibility, usually point to a high-risk tier.</p>

<h3>Risk appetite for AI</h3>
<p>Risk appetite is often expressed in abstract terms — "we take low risk on AI." That is not useful. A practical appetite statement says something like: material customer-facing decisions require human sign-off; systems acting autonomously on financial or personal data require independent validation; and new models are not deployed without a defined monitoring plan. Appetite is not a single number — it is a set of statements about what the organisation is willing to accept.</p>

<h3>Two hypothetical scenarios</h3>
<p><strong>Scenario A (hypothetical):</strong> a customer-facing chatbot answers questions about loan terms and is found to hallucinate a benefit that does not exist. The risk is not primarily a model-accuracy issue — it is a conduct and regulatory issue, because the wrong answer is delivered to customers who then act on it. <strong>Scenario B (hypothetical):</strong> an internal risk model is retrained quarterly on a new dataset, and drift is not monitored. Accuracy degrades gradually, and the 2LOD review that relies on the model's output misses a material change. The risk is operational resilience and data lineage, not model design. Both scenarios illustrate the same point: AI risk is rarely one category, and it rarely fails cleanly.</p>

<p>Once you have a taxonomy and a tiering approach, the question is what to do about it. The next post in this series looks at controls — how to design and operate controls that actually work across the AI lifecycle.</p>

<h3>Key takeaways</h3>
<ul>
  <li>AI risk is structurally different: opacity, non-determinism, scale, speed, data dependency, emergent behaviour.</li>
  <li>Break AI risk into a taxonomy rather than treating it as one category.</li>
  <li>Map AI risk onto existing non-financial categories — do not silo it.</li>
  <li>Assess inherent risk with five factors: customer impact, autonomy, decision materiality, data sensitivity, reversibility.</li>
  <li>Express risk appetite in specific statements, not abstract terms.</li>
</ul>

<p><strong>References</strong> — NIST AI Risk Management Framework 1.0 and Generative AI Profile [VERIFY current versions]; ISO/IEC 23894 (AI risk management); ISO/IEC 42001 (AI management systems); EU AI Act (risk-tiered approach); APRA CPS 230 and CPS 234; OECD AI Principles; Australia's AI Ethics Principles; ASIC Report 798 [VERIFY].</p>

<p class="disclaimer">Views expressed are my own and do not represent those of my employer.</p>`
  },
  {
    id: "controls",
    title: "AI Controls: How to Design Controls That Actually Work",
    altTitles: "Controls that change behaviour, not just audits",
    cat: "AI Controls",
    date: "Oct 2026",
    img: "assets/blog-controls.png",
    excerpt: "Controls only matter when they change behaviour. Here is how to design and operate controls across the AI lifecycle.",
    teaser: "Controls only matter when they change behaviour. Most AI controls fail because they are designed for audits, not for risk. Here is how to do better.",
    body: `<p>The most common failure of AI controls is that they exist on paper. They are written, approved and filed — and then never referenced. The test of a control is whether it changes behaviour, and whether it changes the outcome. That requires controls designed around the AI lifecycle, not around a checklist.</p>

<h3>Controls mapped to the lifecycle</h3>
<p>Controls should be designed at each stage of the AI lifecycle:</p>
<ul>
  <li><strong>Ideation and approval</strong> — use-case classification, risk-tiering, and sign-off before development begins.</li>
  <li><strong>Data sourcing</strong> — data quality, lineage and privacy checks before training.</li>
  <li><strong>Design and build</strong> — model selection, bias assessment, and architectural controls.</li>
  <li><strong>Testing and validation</strong> — independent testing, red-teaming for generative AI, and validation against criteria.</li>
  <li><strong>Deployment</strong> — staged rollout, guardrails and access controls before production.</li>
  <li><strong>Monitoring</strong> — performance, drift, and incident signals in production.</li>
  <li><strong>Change and decommissioning</strong> — retraining, re-approval, and controlled retirement.</li>
</ul>

<h3>Preventive, detective and corrective</h3>
<p><strong>Preventive</strong> controls stop a problem from happening — use-case approval, data controls, access controls. <strong>Detective</strong> controls find a problem after it starts — performance monitoring, drift alerts, incident logging. <strong>Corrective</strong> controls address a problem after it has occurred — incident management, re-approval, rollback. All three are needed; a framework with only preventive controls is slow and brittle, and one with only detective controls is reactive.</p>

<h3>Key control types</h3>
<ul>
  <li><strong>Use-case approval and tiering</strong> — every material AI use case is classified and approved before deployment.</li>
  <li><strong>Data controls</strong> — data quality, lineage and privacy validation before and during training.</li>
  <li><strong>Independent validation and testing</strong> — independent review and red-teaming, particularly for generative AI.</li>
  <li><strong>Human oversight</strong> — human-in-the-loop design for material decisions; oversight that actually reviews.</li>
  <li><strong>Guardrails and access controls</strong> — controls that prevent misuse and limit what the system can do.</li>
  <li><strong>Logging and traceability</strong> — traceability of inputs, outputs, decisions and changes.</li>
  <li><strong>Performance and drift monitoring</strong> — continuous monitoring with defined thresholds and escalation.</li>
  <li><strong>Incident management</strong> — defined process for AI incidents and near-misses.</li>
  <li><strong>Vendor due diligence and contractual controls</strong> — contractual accountability and evidence from third-party providers.</li>
  <li><strong>Training and acceptable-use policy</strong> — staff trained on what the system does and what it should not be used for.</li>
</ul>

<h3>Testing control effectiveness</h3>
<p>A control you have never failed is a control you have never used. 2LOD assurance should look for evidence that controls are operating — evidence that monitoring is live, that incidents are being recorded, that oversight is actually occurring. Ask: has this control been tested? Has it ever been triggered? If the answer is no, the control is aspirational.</p>

<h3>Metrics and KRIs</h3>
<p>Executives and the Board need metrics that are meaningful and actionable. Useful measures include: the number of use cases in each risk tier, the proportion of material use cases with independent validation, the frequency and severity of AI incidents, the drift rate of monitored models, and the timeliness of corrective actions. The point is not to count everything — it is to surface the signals that require a decision.</p>

<h3>Common pitfalls</h3>
<ul>
  <li><strong>Controls that exist on paper only.</strong> Written, approved and never used.</li>
  <li><strong>Over-reliance on human review</strong> that becomes rubber-stamping.</li>
  <li><strong>Controls that do not keep up</strong> with model change, retraining and deployment cadence.</li>
</ul>

<p>Controls are only credible when they are tested and when they change behaviour. The series ends where it began: AI governance is not a document — it is an operating practice.</p>

<h3>Key takeaways</h3>
<ul>
  <li>Map controls to the AI lifecycle, not to a checklist.</li>
  <li>Use preventive, detective and corrective controls together.</li>
  <li>Test control effectiveness — a control never failed is never used.</li>
  <li>Report meaningful metrics and KRIs to executives and the Board.</li>
  <li>Controls must keep pace with model change.</li>
</ul>

<p><strong>References</strong> — NIST AI Risk Management Framework 1.0 and Generative AI Profile [VERIFY current versions]; ISO/IEC 42001 (AI management systems); ISO/IEC 23894 (AI risk management); EU AI Act [VERIFY current versions]; APRA CPS 230 and CPS 234; ASIC Report 798 [VERIFY]; Three Lines model (IIA).</p>

<p class="disclaimer">Views expressed are my own and do not represent those of my employer.</p>`
  }
];
