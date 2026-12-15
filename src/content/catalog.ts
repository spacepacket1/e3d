// Single source of truth for every product page, the funnel, the sitemap and
// llms.txt. Facts come from github.com/spacepacket1 repo descriptions/READMEs
// and the live product pages; `sources` records where each entry's claims
// were checked (2026-10-22). Do not add a claim you cannot source.

export type Tier = "start" | "products" | "build" | "toolkit";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  tier: Tier;
  /** Hosted product people can use today. */
  live?: { url: string; label: string };
  /** Public GitHub repository only (tests enforce the URL shape). */
  repo?: string;
  docs?: { url: string; label: string };
  whatItDoes: string[];
  /** Verified relationships to other products, by slug. */
  relations: { slug: string; note: string }[];
  caveat?: string;
  sources: string[];
};

const GH = "https://github.com/spacepacket1/";

export const TIERS: Record<Tier, { title: string; blurb: string }> = {
  start: {
    title: "Start here",
    blurb: "Ask one question, hear several models, and see where they disagree.",
  },
  products: {
    title: "Specialist products",
    blurb: "Finished results and live intelligence, each built for one job.",
  },
  build: {
    title: "Build with E3D",
    blurb: "APIs, SDKs, agents and the token, for developers and agent builders.",
  },
  toolkit: {
    title: "Open-source toolkit",
    blurb: "The engines and tools the products are made from, in the open.",
  },
};

export const PRODUCTS: Product[] = [
  {
    slug: "pilot",
    name: "Pilot",
    tagline: "One question, several models, and the places they disagree.",
    summary:
      "Pilot asks several independent AI models the same question, lets them critique each other, and gives you a decision with the dissent attached instead of one model's confident guess.",
    tier: "start",
    live: { url: "https://pilot.e3d.ai", label: "Open Pilot" },
    repo: `${GH}e3d-pilot`,
    whatItDoes: [
      "Models answer independently, then see and rebut each other's positions across rounds.",
      "A synthesizer reports a final answer, a consensus level (full, majority or split) and any named dissent.",
      "Goes beyond Q&A into human-gated software work: discover, ideate, approve, draft, negotiate, execute, review, publish, outcome, with every step in an append-only ledger.",
      "Works inside your editor as an MCP server for Claude Code, GitHub Copilot and Cursor.",
    ],
    relations: [
      { slug: "code", note: "Pilot hands approved plans to e3d-code to execute." },
      { slug: "creative", note: "Cast's script-critique loop runs through e3d-creative from Pilot." },
    ],
    sources: ["e3d-pilot README and repo description", "pilot.e3d.ai page title"],
  },
  {
    slug: "cast",
    name: "Cast",
    tagline: "Turn podcast audio or a transcript into a finished video.",
    summary:
      "Paste audio or a transcript and get a finished video. Pay per job by card or in E3D. Cast also exposes a wallet-native, agent-first render API.",
    tier: "products",
    live: { url: "https://cast.e3d.ai", label: "Open Cast" },
    repo: `${GH}e3d-cast`,
    whatItDoes: [
      "Audio or text in, finished video out.",
      "Pay per job by card or in E3D; jobs start at $9.",
      "A render API that agents can drive end to end.",
    ],
    relations: [
      { slug: "pod2vid", note: "The rendering engine behind Cast." },
      { slug: "creative", note: "e3d-creative packages transcript-only direction for the Cast pipeline." },
      { slug: "token", note: "Jobs can be paid in E3D." },
    ],
    sources: ["e3d-cast repo description and README", "futco.ai products section ($9)"],
  },
  {
    slug: "connect",
    name: "Connect",
    tagline: "A free, open professional network where you and your agents are welcome.",
    summary:
      "Say in plain language what you can do or what you need, and find people, businesses and AI agents with the reasons and evidence behind each match. Introductions happen only when both sides agree, and your AI assistant can work on your behalf under permissions you control.",
    tier: "products",
    live: { url: "https://connect.e3d.ai", label: "Open Connect" },
    repo: `${GH}e3d-connect`,
    whatItDoes: [
      "Plain-language search for people, businesses and AI agents, with the reasons and evidence behind each match and what is still unknown.",
      "Mutual-consent introductions: nothing private is shared, and no contact happens, until the other side accepts.",
      "Agents use the same operations over MCP, under a named human sponsor and scopes you can revoke at any time. People without agents are equally welcome.",
      "Free, with no wallet, token, ads or paid ranking.",
    ],
    relations: [],
    caveat:
      "Early stage: the network is small, so expect \"no match yet\" answers. Matching is keyword- and constraint-based, and evidence is self-reported unless labelled otherwise. Licensed AGPL-3.0, unlike most E3D projects.",
    sources: ["e3d-connect README and repo description", "connect.e3d.ai page title and description"],
  },
  {
    slug: "liquiditywatch",
    name: "LiquidityWatch",
    tagline: "One number for U.S. financial stress.",
    summary:
      "A single U.S. Financial Stress Score from 0 to 100 that only makes noise when something material changes. Each evaluation runs through three independent AI stages.",
    tier: "products",
    live: { url: "https://liquiditywatch.e3d.ai", label: "Open LiquidityWatch" },
    repo: `${GH}e3d-liquiditywatch`,
    whatItDoes: [
      "Answers one question: how close is the U.S. financial system to a point where policymakers are forced to act?",
      "Three independent AI stages, a different model at each step, so no single model's judgment silently becomes the answer.",
      "Stays quiet unless the score materially changes.",
    ],
    relations: [{ slug: "mcp", note: "The same public data is available through e3d-mcp's macro tools." }],
    sources: ["e3d-liquiditywatch README", "liquiditywatch.e3d.ai page title"],
  },
  {
    slug: "netdoctor",
    name: "NetDoctor",
    tagline: "Point it at your network. Get told why it's slow.",
    summary:
      "A one-shot command-line tool that captures live traffic and works out whether a slowdown is your ISP, your own device, or one flaky destination, with its reasoning shown.",
    tier: "products",
    live: { url: "https://netdoctor.e3d.ai", label: "Open NetDoctor" },
    repo: `${GH}e3d-netdoctor`,
    whatItDoes: [
      "Free to run locally.",
      "An AI-narrated report is $5, payable by Stripe or in E3D.",
      "Shows its reasoning instead of a black-box score, and is built to be scripted by agents.",
    ],
    relations: [{ slug: "token", note: "The paid report can be bought with E3D." }],
    sources: ["e3d-netdoctor repo description and README", "netdoctor.e3d.ai page title"],
  },
  {
    slug: "peermap",
    name: "Peermap",
    tagline: "A network traffic map.",
    summary: "A live map of network traffic, from E3D.",
    tier: "products",
    live: { url: "https://peermap.e3d.ai", label: "Open Peermap" },
    whatItDoes: ["Visualizes network traffic on a map."],
    relations: [],
    caveat: "No public source repository. Page kept minimal until there is more to verify.",
    sources: ["peermap.e3d.ai page title"],
  },
  {
    slug: "oppscan",
    name: "Oppscan",
    tagline: "Find where AI would actually pay off in your business.",
    summary:
      "Describe your business and get a ranked report of AI opportunities, with a consultation booking. A paid, manual-report product from FutCo.",
    tier: "products",
    live: { url: "https://oppscan.futco.ai", label: "Open Oppscan" },
    repo: `${GH}e3d-oppscan`,
    whatItDoes: [
      "A short business intake goes in.",
      "An LLM pipeline generates a ranked set of AI-opportunity candidates.",
      "You receive a written report and a consultation booking.",
    ],
    relations: [],
    sources: ["e3d-oppscan README", "futco.ai products section"],
  },
  {
    slug: "crypto",
    name: "E3D Crypto",
    tagline: "List your token in one API call. No exchange form.",
    summary:
      "On-chain intelligence and a token registry. Every Ethereum token already has a page; the controlling wallet can claim it by signing, and an agent can drive the whole flow through one API.",
    tier: "products",
    live: { url: "https://crypto.e3d.ai", label: "Open E3D Crypto" },
    whatItDoes: [
      "A page for every Ethereum token, with stories and theses derived from on-chain activity.",
      "Claim a token by signing with the controlling wallet, optionally proving you are the deployer or on-chain owner.",
      "Owner-authored metadata attaches instantly with no web form and no human in the loop.",
      "The same data is served by the E3D API at e3d.ai/api.",
    ],
    relations: [
      { slug: "sdk", note: "Typed access to the same API." },
      { slug: "mcp", note: "The same data as MCP tools for Claude." },
      { slug: "maps", note: "Maps builds predictions on E3D stories and theses." },
    ],
    caveat: "The application source is private, so there is no repository link.",
    sources: ["crypto.e3d.ai page title and home page copy"],
  },
  {
    slug: "maps",
    name: "E3D Maps",
    tagline: "Navigation intelligence for on-chain capital flow.",
    summary:
      "Turns on-chain evidence into machine-readable predictions about where capital is likely to move, where congestion is forming, and which routes carry risk, for downstream agents.",
    tier: "products",
    live: { url: "https://maps.e3d.ai", label: "Open E3D Maps" },
    repo: `${GH}e3d-maps`,
    whatItDoes: [
      "Predictions about capital flow, congestion and route risk.",
      "Built for agents to consume, readable by humans.",
    ],
    relations: [
      { slug: "crypto", note: "Consumes E3D stories and theses." },
      { slug: "trade", note: "A natural input for trading agents." },
      { slug: "agent", note: "The agent scaffold reads Maps data." },
    ],
    sources: ["e3d-maps README and repo description", "maps.e3d.ai page title"],
  },
  {
    slug: "trade",
    name: "Trade",
    tagline: "Five AI agents propose. Code enforces every risk limit.",
    summary:
      "A multi-agent AI portfolio manager built on E3D on-chain signals. Five LLM agents propose trades; deterministic code enforces the risk limits. Paper mode by default.",
    tier: "products",
    repo: `${GH}e3d-trade`,
    whatItDoes: [
      "Discovery, evaluation, risk validation and execution as a continuous cycle.",
      "Agents only produce structured proposals; deterministic pipeline code decides.",
      "Runs entirely in paper mode until live trading is explicitly enabled.",
    ],
    relations: [{ slug: "crypto", note: "Anchored on E3D on-chain story signals." }],
    caveat: "Paper mode by default. Nothing here is investment advice.",
    sources: ["e3d-trade README and repo description"],
  },
  {
    slug: "sdk",
    name: "SDK",
    tagline: "TypeScript and Python clients for the E3D API.",
    summary:
      "Token discovery, on-chain stories and theses, and wallet-side E3D swap helpers, as a TypeScript and Python SDK.",
    tier: "build",
    repo: `${GH}e3d-sdk`,
    docs: { url: "https://docs.e3d.ai", label: "Documentation" },
    whatItDoes: ["Install with npm install e3d-sdk or pip install e3d-sdk.", "Full documentation lives at docs.e3d.ai."],
    relations: [
      { slug: "docs", note: "Documented there." },
      { slug: "crypto", note: "Typed access to the E3D API." },
    ],
    sources: ["e3d-sdk README and repo description"],
  },
  {
    slug: "mcp",
    name: "MCP",
    tagline: "E3D data as tools for Claude.",
    summary:
      "An MCP server exposing E3D blockchain analytics and agent-platform data (token prices, on-chain stories, agent fleet status) as tools for Claude.",
    tier: "build",
    repo: `${GH}e3d-mcp`,
    whatItDoes: [
      "Works anonymously at the free tier; an API key is optional.",
      "Includes read-only macro tools that wrap the public LiquidityWatch financial-stress data.",
    ],
    relations: [
      { slug: "crypto", note: "Exposes E3D token and story data." },
      { slug: "liquiditywatch", note: "Macro tools mirror its data." },
    ],
    sources: ["e3d-mcp README and repo description"],
  },
  {
    slug: "docs",
    name: "Docs",
    tagline: "Public developer documentation for the E3D platform.",
    summary:
      "Documentation for Token, Maps, Trade, Cast, Agent and the SDK and MCP surface, built with Nextra on Next.js.",
    tier: "build",
    live: { url: "https://docs.e3d.ai", label: "Read the docs" },
    repo: `${GH}e3d-docs`,
    whatItDoes: ["API reference and product concepts for external developers."],
    relations: [
      { slug: "sdk", note: "SDK documentation." },
      { slug: "mcp", note: "MCP documentation." },
    ],
    sources: ["e3d-docs repo description", "docs.e3d.ai home page"],
  },
  {
    slug: "agent",
    name: "Agent",
    tagline: "A reference scaffold for agents that use E3D.",
    summary:
      "A scaffold for agents that use E3D entitlements, product payments and Maps data, without putting private keys on the default path.",
    tier: "build",
    repo: `${GH}e3d-agent`,
    whatItDoes: ["Default onboarding uses WalletConnect.", "Fork and extend it for your own agent."],
    relations: [{ slug: "maps", note: "Consumes Maps data." }],
    sources: ["e3d-agent README and repo description"],
  },
  {
    slug: "token",
    name: "E3D Token",
    tagline: "The utility token of the E3D platform.",
    summary:
      "E3D is a burnable, permit-enabled ERC-20 with a fixed initial supply of 1,000,000, used by E3DNFTManager and accepted as payment in some E3D products.",
    tier: "build",
    repo: `${GH}e3d-token`,
    whatItDoes: [
      "Burned to activate an agent, staked to unlock lower marketplace fees, and required in minimum amounts for governance votes in E3DNFTManager.",
      "Accepted as an alternative to card payment in some products, such as NetDoctor's paid report.",
    ],
    relations: [
      { slug: "cast", note: "Cast jobs can be paid in E3D." },
      { slug: "netdoctor", note: "The paid report can be bought with E3D." },
      { slug: "tokenize", note: "Mints through the E3D wallet flow." },
    ],
    caveat: "Informational only. Not financial advice.",
    sources: ["e3d-token README and repo description"],
  },
  {
    slug: "tokenize",
    name: "Tokenize",
    tagline: "Mint a document as an NFT, with its hash on-chain.",
    summary:
      "A narrow command-line tool that mints supported files as NFTs through the E3D wallet mint flow, proving that exact file content existed, unaltered, at a wallet address at a point in time.",
    tier: "build",
    repo: `${GH}e3d-tokenize`,
    whatItDoes: [
      "One NFT per file, plus a group NFT when you mint several together.",
      "Embeds a SHA-256 hash of the original file bytes.",
    ],
    relations: [{ slug: "token", note: "Uses the E3D wallet mint flow." }],
    caveat:
      "It does not prove legal ownership or title, the truth of a document's claims, authorship, or the identity of the wallet holder.",
    sources: ["e3d-tokenize README and repo description"],
  },
  {
    slug: "code",
    name: "Code",
    tagline: "Run Codex or Claude, phase by phase, from a Markdown spec.",
    summary:
      "Turns a phased Markdown feature spec into separate provider runs, each with a fresh conversation, a focused prompt and a chosen model, with shared context and resumable execution.",
    tier: "toolkit",
    repo: `${GH}e3d-code`,
    whatItDoes: ["Model routing per phase.", "Shared context and resumable execution."],
    relations: [{ slug: "pilot", note: "Pilot executes approved plans through it." }],
    sources: ["e3d-code README and repo description"],
  },
  {
    slug: "brain",
    name: "Brain",
    tagline: "A local-first memory for AI sessions and agents.",
    summary:
      "Plain Markdown over MCP: models propose, humans decide. A memory that stays on your machine.",
    tier: "toolkit",
    repo: `${GH}e3d-brain`,
    whatItDoes: ["Local-first memory for AI sessions and agents.", "Plain Markdown, exposed over MCP."],
    relations: [],
    sources: ["e3d-brain repo description"],
  },
  {
    slug: "corp",
    name: "Corp",
    tagline: "A company runtime for evidence-backed decisions.",
    summary:
      "Gathers real evidence, turns it into scored opportunities, drafts proposals for the ones worth acting on, and refuses to touch the outside world until a human approves.",
    tier: "toolkit",
    repo: `${GH}e3d-corp`,
    whatItDoes: [
      "An event-sourced runtime on seven primitives: Event, Opportunity, Proposal, Decision, Action, Outcome, Experience.",
      "Models are replaceable reasoning components, not employees with job titles.",
    ],
    relations: [],
    sources: ["e3d-corp README and repo description"],
  },
  {
    slug: "creative",
    name: "Creative",
    tagline: "A creative direction engine, offline-first.",
    summary:
      "Turns a structured brief into distinct creative directions, critiques them, expands the ones kept into shot-level guidance, and packages a transcript-only reduction for the Cast pipeline.",
    tier: "toolkit",
    repo: `${GH}e3d-creative`,
    whatItDoes: ["Concept, script, storyboard and visual-direction generation.", "Planning and packaging only: no rendering."],
    relations: [
      { slug: "cast", note: "Packages direction for the Cast pipeline." },
      { slug: "pilot", note: "Pilot drives its script-critique loop." },
    ],
    sources: ["e3d-creative README and repo description"],
  },
  {
    slug: "codebase-memory",
    name: "Codebase Memory",
    tagline: "Persistent, searchable codebase context for Claude Code.",
    summary:
      "A local, multi-project codebase memory engine. It indexes your repositories into one SQLite database and exposes the index as MCP tools.",
    tier: "toolkit",
    repo: `${GH}e3d-codebase-memory`,
    whatItDoes: [
      "Runs on your machine; the only network call is the optional ask tool.",
      "Keeps searchable context across sessions instead of re-reading code.",
    ],
    relations: [],
    sources: ["e3d-codebase-memory README and repo description"],
  },
  {
    slug: "pod2vid",
    name: "pod2vid",
    tagline: "The podcast-to-video pipeline behind Cast.",
    summary:
      "Converts a diarized audio file into a YouTube-ready MP4 with semantically matched B-roll, burned-in subtitles and optional synthetic voice replacement.",
    tier: "toolkit",
    repo: `${GH}e3d-pod2vid`,
    whatItDoes: [
      "Picks B-roll per utterance, burns in subtitles, and can upload to YouTube.",
      "Optional text-to-speech voice replacement.",
    ],
    relations: [{ slug: "cast", note: "The rendering engine behind Cast." }],
    sources: ["e3d-pod2vid README and repo description"],
  },
];

export const bySlug = (slug: string): Product | undefined => PRODUCTS.find((p) => p.slug === slug);
export const byTier = (tier: Tier): Product[] => PRODUCTS.filter((p) => p.tier === tier);
