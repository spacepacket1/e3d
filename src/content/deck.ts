// The E3D Ecosystem pitch deck. The slides are images (public/deck/slide-NN.jpg), so each
// carries a title and a text description for screen readers and search engines.
// Keep these in step with the slides if the deck changes.

export type Slide = { title: string; alt: string };

export const DECK_PDF = "/deck/E3D_Ecosystem_Pitch_Deck.pdf";

export const DECK: Slide[] = [
  {
    title: "E3D: An ever-evolving ecosystem of intelligence",
    alt: "Title slide: E3D, an ever-evolving ecosystem of intelligence. Build. Connect. Discover. Evolve. A wireframe illustration of a brain sits beside the title.",
  },
  {
    title: "The Confidence Trap: Why single-model enterprise AI is structurally flawed",
    alt: "Six failure modes of a single AI model arranged around a central 'Single-Model AI' node: sycophancy, guessing, reward hacking, blind spots, self-correction failure and false citations. Each carries a cited research finding (npj Digital Medicine 2025, OpenAI 2025, Stanford/Yale 2025, Google DeepMind 2024).",
  },
  {
    title: "E3D Pilot: Multi-model debate and convergence",
    alt: "Diagram of E3D Pilot. One question passes through a prism to four independent models (Claude, GPT, Gemini, Grok), which critique and defend each other, then a synthesizer outputs a consensus and a dissent. A worked example about sharing a Postgres schema between regulated B2B customers shows the dissent kept on the record.",
  },
  {
    title: "Architecture I: Human-gated autonomy",
    alt: "A pipeline of seven stages: Discover, Ideate, Draft, Negotiate, Execute, Review and Publish. Approval Gate 1 sits after Ideate, where a human approves the idea and target plan. Approval Gate 2 sits at the end, where a human approves the merge.",
  },
  {
    title: "Architecture II: The immutable provenance graph",
    alt: "A chain from idea, to models consulted, to human approver, to code executed, to outcome, with each step written to an append-only events.jsonl ledger. Three notes: the ledger links ideas, debates, approvals and outcomes; cross-session memory lets a fresh AI session read earlier decisions; attribution and compliance gives a verifiable trace of models, human gates and dissent.",
  },
  {
    title: "The open-source moat: Ubiquity as a strategy",
    alt: "A tower with an open-source bedrock (MIT-licensed e3d-pilot, e3d-code and e3d-brain) at the base, developer tooling (SDKs and Model Context Protocol) in the middle, and enterprise SaaS and tokenized capabilities at the top. Callouts describe the standard, the bedrock and the monetization vector.",
  },
  {
    title: "Zero-friction integration: Meeting developers where they are",
    alt: "An E3D MCP server in the middle connects to VS Code with Copilot, Cursor, Claude Code CLI and Codex CLI. Three benefits: mid-task deliberation, instant multi-model injection, and an end-to-end propose-to-execute pipeline inside the developer's existing interface.",
  },
  {
    title: "Breadth and depth: Every capability becomes a building block",
    alt: "A map with E3D Pilot as the foundational core, connected to specialist products (Cast, NetDoctor, Trade), the open-source toolkit (e3d-code, e3d-brain, e3d-corp) and developer infrastructure (SDK, MCP, Token). A legend explains each group.",
  },
  {
    title: "Specialist products: Intelligence applied",
    alt: "Six products, each with a one-line description: Cast turns podcast audio and transcripts into video; LiquidityWatch distills macro market data into a measure of U.S. financial stress; NetDoctor diagnoses why network infrastructure is slow or failing; Oppscan finds where AI integration will yield measurable ROI; Trade has five AI agents propose DeFi strategies while deterministic code enforces risk limits; E3D Maps traces the flow of decentralized capital across on-chain networks.",
  },
  {
    title: "Customizable reasoning: Choose the skills, not just the models",
    alt: "A mock configuration dashboard with debate seats filled by expert skills (the Economist, the Skeptic, the Security Auditor) and an empty fourth seat, with more experts such as the Customer, the Regulator and the Legal Counsel available to drag in. Three notes: role-based deliberation, E3D Skills (30 MIT-licensed expert lenses) and auditable perspectives.",
  },
  {
    title: "The E3D structural advantage",
    alt: "A comparison table of single LLM chatbots, unsupervised autonomous agents and the E3D ecosystem across five rows. Blind-spot mitigation: multi-model debate and consensus. Safety and governance: cryptographic human gates. Decision provenance: an immutable ledger. Workflow friction: native MCP integration in the IDE. Extensibility: an MIT open-source bedrock.",
  },
  {
    title: "Market opportunity and the business model",
    alt: "A revenue flywheel of open-source adoption, API and token pricing, enterprise hosted seats and specialist SaaS, with four notes: API and token-based usage, enterprise hosted seats, specialist SaaS subscriptions, and the flywheel effect, where open-source tooling drives developer ubiquity, which drives API usage, which funds new products.",
  },
  {
    title: "Enterprise validation: An essential risk-management layer",
    alt: "Before E3D, an airline chatbot invents a refund policy and a legal AI invents case law. With E3D, a dissenting model flags the contested claim, execution pauses at cryptographic Gate 1, and a human decides from an auditable transcript. Three notes cover the cost of blind trust, the E3D defense and the shift from liability to asset.",
  },
  {
    title: "The synthesis arc: A recursive innovation cycle",
    alt: "An infinity-shaped flywheel through Discover, Connect, Reason, Build, Evaluate and Learn. E3D Pilot evaluates architectural plans, E3D Brain stores contextual memory, E3D Creative generates visual assets and E3D Code writes software. Every turn of the cycle produces new, reusable capabilities.",
  },
  {
    title: "Autonomy must be earned",
    alt: "Closing slide: Autonomy must be earned. Innovation lives at the intersection. Intelligence should be collaborative. The future of AI is an open, networked ecosystem where independent perspectives are challenged, evaluated and synthesized. Join us in building the ecosystem of compounding intelligence.",
  },
];
