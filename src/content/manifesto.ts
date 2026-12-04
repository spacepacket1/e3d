// Generated from the "The E3D Manifesto" section of README.md (verbatim).
// Inline markup: [text](https://url) links and **bold**. Edit the README, then regenerate, or edit here and keep README in sync.

export type ManifestoBlock = { t: "p"; text: string } | { t: "ul"; items: string[] };
export type ManifestoSection = { n: number; title: string; blocks: ManifestoBlock[] };

export const MANIFESTO: ManifestoSection[] = [
  {
    "n": 1,
    "title": "The vision is bigger than any product",
    "blocks": [
      {
        "t": "p",
        "text": "We believe the greatest opportunity presented by artificial intelligence is not simply the ability to build better software, automate existing processes, or create more efficient businesses."
      },
      {
        "t": "p",
        "text": "It is the ability to fundamentally change how innovation itself happens."
      },
      {
        "t": "p",
        "text": "We envision an expanding ecosystem of intelligence in which software, AI models, agents, knowledge, data, and human creativity come together to create capabilities that none could achieve independently."
      },
      {
        "t": "p",
        "text": "An ecosystem in which every new capability becomes a building block for the next."
      },
      {
        "t": "p",
        "text": "This is E3D."
      },
      {
        "t": "p",
        "text": "E3D is not defined by a single product, technology, market, or artificial intelligence model. It is defined by a philosophy of continuous discovery, experimentation, creation, and evolution."
      },
      {
        "t": "p",
        "text": "What we have built today is not the destination. It is the foundation for what we can build tomorrow."
      }
    ]
  },
  {
    "n": 2,
    "title": "Our history is evidence of our vision",
    "blocks": [
      {
        "t": "p",
        "text": "E3D began with a desire to understand the complex relationships within blockchain networks."
      },
      {
        "t": "p",
        "text": "We built infrastructure to collect, analyze, visualize, and interpret vast amounts of blockchain data. We explored how artificial intelligence could identify patterns, uncover relationships, generate narratives, form hypotheses, and transform raw information into actionable intelligence."
      },
      {
        "t": "p",
        "text": "That foundation gave rise to new ideas."
      },
      {
        "t": "p",
        "text": "Blockchain intelligence became navigation intelligence. Navigation intelligence created opportunities for autonomous agents. Agents introduced new requirements for reasoning, identity, payments, execution, and risk management."
      },
      {
        "t": "p",
        "text": "These requirements led to new capabilities, and those capabilities opened doors to entirely different markets."
      },
      {
        "t": "p",
        "text": "We began building tools to improve our own software development. Those tools evolved into systems for multi-model reasoning, collaborative decision-making, persistent memory, business operations, research, and creative production."
      },
      {
        "t": "p",
        "text": "The ecosystem expanded beyond blockchain, not because we abandoned our original vision, but because we followed it."
      },
      {
        "t": "p",
        "text": "Our history demonstrates a recurring pattern: solving one problem creates the capabilities to solve others, often in domains we had not originally considered."
      },
      {
        "t": "p",
        "text": "**The strongest evidence of our vision is not any individual product we have created. It is the continuous evolution of the ecosystem itself.**"
      }
    ]
  },
  {
    "n": 3,
    "title": "Open source is a foundation for compounding innovation",
    "blocks": [
      {
        "t": "p",
        "text": "We believe software should be designed not only for what it does today, but for what others might do with it tomorrow."
      },
      {
        "t": "p",
        "text": "Most E3D projects are open source. They are designed to be independently useful, extensible, and capable of participating in larger systems."
      },
      {
        "t": "p",
        "text": "A developer should be able to take a single E3D component, use it to solve a specific problem, modify it, extend it, or combine it with technologies that have nothing to do with E3D."
      },
      {
        "t": "p",
        "text": "We do not expect every important innovation to originate within our organization."
      },
      {
        "t": "p",
        "text": "The world is filled with extraordinary developers, researchers, entrepreneurs, and open-source communities creating remarkable technologies."
      },
      {
        "t": "p",
        "text": "We want to discover those technologies, learn from them, build upon them, contribute to them, and connect them in ways that create new possibilities."
      },
      {
        "t": "p",
        "text": "Open source is not merely a distribution strategy."
      },
      {
        "t": "p",
        "text": "It is a mechanism for accelerating collective innovation."
      },
      {
        "t": "p",
        "text": "We believe successful commercial products and thriving open-source ecosystems can reinforce one another. Sustainable businesses fund continued development, while open technologies expand participation, experimentation, adoption, and opportunity."
      }
    ]
  },
  {
    "n": 4,
    "title": "Innovation lives at the intersection",
    "blocks": [
      {
        "t": "p",
        "text": "Some of the most powerful innovations emerge not from inventing something entirely new, but from discovering previously unrecognized connections between existing ideas."
      },
      {
        "t": "ul",
        "items": [
          "Blockchain and artificial intelligence.",
          "Network analysis and financial intelligence.",
          "Persistent memory and autonomous agents.",
          "Multi-model reasoning and software engineering.",
          "Business intelligence and creative production.",
          "Machine learning and cryptographic provenance."
        ]
      },
      {
        "t": "p",
        "text": "Each represents a potential intersection where established technologies can become something greater through combination."
      },
      {
        "t": "p",
        "text": "E3D is deliberately designed to explore these intersections."
      },
      {
        "t": "p",
        "text": "We reject the assumption that a software company must confine its intellectual curiosity to a single industry or product category."
      },
      {
        "t": "p",
        "text": "Knowledge is transferable. Technologies are composable. Ideas are interconnected."
      },
      {
        "t": "p",
        "text": "The broader our foundation of capabilities becomes, the greater the number of possibilities we can explore."
      },
      {
        "t": "p",
        "text": "Innovation is not always invention."
      },
      {
        "t": "p",
        "text": "**Sometimes innovation is recognizing that two things which have never been connected belong together.**"
      }
    ]
  },
  {
    "n": 5,
    "title": "Intelligence should be collaborative, not monolithic",
    "blocks": [
      {
        "t": "p",
        "text": "No single AI model possesses all knowledge, all perspectives, or all methods of reasoning."
      },
      {
        "t": "p",
        "text": "Different models have different strengths, weaknesses, assumptions, and approaches to solving problems."
      },
      {
        "t": "p",
        "text": "We believe intelligence becomes more powerful when independent perspectives are brought together, challenged, evaluated, and synthesized."
      },
      {
        "t": "p",
        "text": "This philosophy is embodied in [E3D Pilot](https://github.com/spacepacket1/e3d-pilot)."
      },
      {
        "t": "p",
        "text": "Rather than treating the output of one model as authoritative, we create environments where multiple models can reason independently, challenge one another, expose disagreements, and improve proposed solutions before action is taken."
      },
      {
        "t": "p",
        "text": "Consensus is valuable, but disagreement is equally valuable."
      },
      {
        "t": "p",
        "text": "A dissenting perspective may reveal an overlooked opportunity, an incorrect assumption, or a risk that everyone else missed."
      },
      {
        "t": "p",
        "text": "We believe the future of AI will increasingly involve networks of intelligence rather than dependence on individual models."
      },
      {
        "t": "p",
        "text": "Those networks will combine specialized models, agents, knowledge systems, deterministic software, and human judgment."
      },
      {
        "t": "p",
        "text": "E3D intends to help build that future."
      }
    ]
  },
  {
    "n": 6,
    "title": "Intelligence requires continuity",
    "blocks": [
      {
        "t": "p",
        "text": "Intelligence without memory is forced to repeatedly rediscover what it already learned."
      },
      {
        "t": "p",
        "text": "Every experiment, decision, failure, insight, and successful outcome represents knowledge that should contribute to future progress."
      },
      {
        "t": "p",
        "text": "We believe knowledge should persist beyond individual conversations, AI sessions, models, applications, and organizations."
      },
      {
        "t": "p",
        "text": "It should be portable, accessible, attributable, and capable of evolving as new information becomes available."
      },
      {
        "t": "p",
        "text": "[E3D Brain](https://github.com/spacepacket1/e3d-brain), [E3D Codebase Memory](https://github.com/spacepacket1/e3d-codebase-memory), and our work on decision provenance reflect this principle."
      },
      {
        "t": "p",
        "text": "We want systems that remember not only what was decided, but why it was decided, what alternatives were considered, what evidence was available, and what happened afterward."
      },
      {
        "t": "p",
        "text": "The ability to accumulate experience is central to the evolution of intelligence."
      },
      {
        "t": "p",
        "text": "We should not simply build systems that can think."
      },
      {
        "t": "p",
        "text": "We should build systems that can learn from their own history."
      }
    ]
  },
  {
    "n": 7,
    "title": "We build the tools that help us build",
    "blocks": [
      {
        "t": "p",
        "text": "One of the most important characteristics of the E3D ecosystem is that its components increasingly participate in the creation and improvement of the ecosystem itself."
      },
      {
        "t": "p",
        "text": "E3D Pilot helps discover, evaluate, and refine new ideas."
      },
      {
        "t": "p",
        "text": "E3D Code helps turn those ideas into working software."
      },
      {
        "t": "p",
        "text": "E3D Brain preserves knowledge and experience."
      },
      {
        "t": "p",
        "text": "E3D Corp helps identify business opportunities and evaluate proposed actions."
      },
      {
        "t": "p",
        "text": "E3D Creative, pod2vid, and Cast help communicate what we create."
      },
      {
        "t": "p",
        "text": "E3D Skills introduces new perspectives and methods of reasoning."
      },
      {
        "t": "p",
        "text": "Experiments such as E3D Loop explore how these capabilities can work together, incorporating technologies developed by others."
      },
      {
        "t": "p",
        "text": "Each capability improves our ability to develop the next capability."
      },
      {
        "t": "p",
        "text": "Each new product creates opportunities to improve the infrastructure from which it was built."
      },
      {
        "t": "p",
        "text": "This creates a recursive innovation cycle:"
      },
      {
        "t": "p",
        "text": "**Discover → Connect → Reason → Build → Evaluate → Learn → Discover Again**"
      },
      {
        "t": "p",
        "text": "We are not attempting to create unchecked, self-improving machines."
      },
      {
        "t": "p",
        "text": "We are building an environment in which humans and artificial intelligence can continuously improve their collective ability to innovate."
      }
    ]
  },
  {
    "n": 8,
    "title": "Autonomy must be earned",
    "blocks": [
      {
        "t": "p",
        "text": "We believe AI should expand human potential, not eliminate human responsibility."
      },
      {
        "t": "p",
        "text": "Intelligence, authority, and execution are distinct capabilities."
      },
      {
        "t": "p",
        "text": "The ability of an AI system to recommend an action does not automatically grant it the authority to perform that action."
      },
      {
        "t": "p",
        "text": "Consequential decisions should be supported by evidence, constrained by explicit rules, and subject to appropriate oversight."
      },
      {
        "t": "p",
        "text": "Where deterministic software can enforce a requirement, we should not rely solely on a probabilistic model to respect it."
      },
      {
        "t": "p",
        "text": "Where uncertainty exists, it should be exposed rather than concealed."
      },
      {
        "t": "p",
        "text": "Where decisions are made, their origins and consequences should be traceable."
      },
      {
        "t": "p",
        "text": "Our goal is not to maximize autonomy for its own sake."
      },
      {
        "t": "p",
        "text": "It is to create increasingly capable systems that deserve increasing levels of trust."
      }
    ]
  },
  {
    "n": 9,
    "title": "The ecosystem is greater than the sum of its parts",
    "blocks": [
      {
        "t": "p",
        "text": "E3D is already exploring a broad spectrum of capabilities:"
      },
      {
        "t": "ul",
        "items": [
          "Blockchain and financial intelligence",
          "Multi-model reasoning and deliberation",
          "AI-assisted software development",
          "Persistent knowledge and memory",
          "Business intelligence and organizational decision-making",
          "Agent infrastructure and interoperability",
          "Creative intelligence and multimedia production",
          "Network diagnostics",
          "Reusable reasoning skills",
          "Model training and decentralized intelligence research"
        ]
      },
      {
        "t": "p",
        "text": "These are not simply unrelated projects assembled under a common brand."
      },
      {
        "t": "p",
        "text": "They represent an expanding collection of capabilities that can be recombined, extended, and applied to new problems."
      },
      {
        "t": "p",
        "text": "Some will become commercial products. Some will remain developer tools. Some will be research experiments. Others may become foundational components of technologies that we cannot yet imagine."
      },
      {
        "t": "p",
        "text": "Not every experiment will succeed."
      },
      {
        "t": "p",
        "text": "But every meaningful experiment has the potential to contribute something to the ecosystem: knowledge, software, experience, infrastructure, or a better understanding of what is possible."
      },
      {
        "t": "p",
        "text": "The value of E3D is not merely the combined value of its individual products."
      },
      {
        "t": "p",
        "text": "It is also the growing potential created by the relationships between them."
      }
    ]
  },
  {
    "n": 10,
    "title": "The future is not a fixed roadmap",
    "blocks": [
      {
        "t": "p",
        "text": "Artificial intelligence is progressing too rapidly for anyone to accurately predict its ultimate form."
      },
      {
        "t": "p",
        "text": "New models will emerge. New architectures will be invented. New protocols will become standards. Hardware will improve. Entire categories of technology will appear that do not exist today."
      },
      {
        "t": "p",
        "text": "We embrace that uncertainty."
      },
      {
        "t": "p",
        "text": "Our objective is not to predict every future development."
      },
      {
        "t": "p",
        "text": "Our objective is to build an ecosystem capable of adapting to, incorporating, and benefiting from those developments."
      },
      {
        "t": "p",
        "text": "We will continue to explore large language models, smaller specialized models, local intelligence, distributed systems, decentralized networks, agent collaboration, and emerging forms of machine reasoning."
      },
      {
        "t": "p",
        "text": "We will follow evidence rather than hype."
      },
      {
        "t": "p",
        "text": "We will adopt better technologies when they emerge, regardless of who created them."
      },
      {
        "t": "p",
        "text": "We will challenge our own assumptions."
      },
      {
        "t": "p",
        "text": "And we will continue to build."
      }
    ]
  },
  {
    "n": 11,
    "title": "An invitation to build with us",
    "blocks": [
      {
        "t": "p",
        "text": "E3D is an invitation to developers, researchers, entrepreneurs, businesses, and curious minds who believe the future of intelligence should be open, collaborative, and continuously evolving."
      },
      {
        "t": "p",
        "text": "Use our tools."
      },
      {
        "t": "p",
        "text": "Challenge our ideas."
      },
      {
        "t": "p",
        "text": "Improve our technology."
      },
      {
        "t": "p",
        "text": "Connect our components with your own."
      },
      {
        "t": "p",
        "text": "Build things we never anticipated."
      },
      {
        "t": "p",
        "text": "We do not want to simply participate in the next generation of artificial intelligence."
      },
      {
        "t": "p",
        "text": "We want to help create the conditions under which the next generation of innovation becomes possible."
      },
      {
        "t": "p",
        "text": "The future of E3D will not be measured solely by the products we release, the models we support, or the markets we enter."
      },
      {
        "t": "p",
        "text": "It will be measured by what becomes possible because of what we have built."
      },
      {
        "t": "p",
        "text": "**Every product is a beginning.**"
      },
      {
        "t": "p",
        "text": "**Every connection is an opportunity.**"
      },
      {
        "t": "p",
        "text": "**Every discovery expands what is possible.**"
      },
      {
        "t": "p",
        "text": "**The ecosystem is never finished.**"
      }
    ]
  }
];
