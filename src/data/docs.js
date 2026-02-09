export const docCategories = [
    {
        title: "Introduction",
        items: [
            { id: "readme", title: "Project Overview" },
            { id: "konmari", title: "KonMari Standards" },
            { id: "living-project", title: "Living Project Protocol" }
        ]
    },
    {
        title: "Architecture",
        items: [
            { id: "architecture", title: "System Overview" },
            { id: "rituals-memory", title: "Rituals & Memory" },
            { id: "tidying", title: "Tidying & Health" }
        ]
    },
    {
        title: "Capabilities",
        items: [
            { id: "tools", title: "Marie's Toolset" },
            { id: "recovery", title: "Resilience & Recovery" }
        ]
    }
];

export const docContent = {
    readme: `# 📔 MarieCoder Project Documentation\n\nWelcome to the heart of the MarieCoder project. This garden of knowledge is designed to help you understand the philosophy, architecture, and machinery behind your highly capable AI coding partner.\n\n### 🚀 Getting Started\nMarieCoder is a premium, mindful AI coding partner for VS Code. She doesn't just write code; she cultivates it. Inspired by the KonMari philosophy, Marie helps you build software that is intentional, pure, and a joy to maintain.`,
    konmari: `# MarieCoder Development Standards (KonMari)\n\n> *Guidance, not gospel. Pause, reflect, and choose with intention. Continuous evolution over perfection.*\n\n### 🎯 Core Philosophy\n**Inspired by KonMari Method**: We approach code with mindfulness—honoring what served us, learning from it, and evolving with gratitude. Philosophy guides our thinking; clarity guides our code.`,
    architecture: `# System Architecture: MarieCoder 🏗️\n\nMarieCoder is designed with a strict emphasis on structural clarity and emotional alignment. The core architectural pattern is **Joy Zoning**, which protects the high-level intent from low-level mechanical noise.\n\n### 🏗️ Joy Zoning Protocol\n1. **Joyful (Domain)**: Core application logic.\n2. **Infrastructure**: Adapters and Orchestration.\n3. **Plumbing**: Low-level utilities.`,
    tools: `# Marie's Toolset 🛠️\n\nMarie's intelligence is expressed through a diverse registry of autonomous tools. These tools are categorized by their role in the project lifecycle and follow the KonMari Philosophy—preferring intentional, respectful, and surgical interventions over bulk changes.`,
    tidying: `# Tidying & Health Guide 🧹\n\nThis document details how MarieCoder perceives the "Cleanliness" and "Joy" of the workspace, using sophisticated heuristics inspired by the KonMari categories.\n\n### 🧼 The Joy Score\nEvery file in the workspace is assigned a **Joy Score** (0-100) calculated by the checkCodeHealth utility.`,
    recovery: `# Resilience & Recovery Strategies 🩹\n\nMarieCoder is designed to be a resilient partner. When the technical path becomes obscured by failures, lints, or architectural complexity, the agent follows a set of **Mindful Recovery Protocols**.`,
    "rituals-memory": `# Rituals & Strategic Memory ⚓\n\nThis document dives into the "Intimate Machinery" of MarieCoder—the rituals that govern its behavior and the memory that grounds its technical decisions.`,
    "living-project": `# The Living Project Protocol 🌿\n\n> "The question of what you want to own is actually the question of how you want to live your life." — Marie Kondo\n\nThis codebase is not a static artifact; it is a **living entity**. It breathes, grows, and requires care. We do not just "maintain" it; we cultivate it.`
};

// Flattened docs for easy access
export const docs = Object.keys(docContent).map(id => ({
    id,
    title: docCategories.flatMap(c => c.items).find(i => i.id === id)?.title || id,
    content: docContent[id]
}));
