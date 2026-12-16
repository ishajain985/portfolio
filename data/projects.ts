export type Category = "hardware" | "software" | "design-impact" | "creative";

export interface Project {
  id: string;
  title: string;
  category: Category;
  dates: string;
  sortDate: number; // YYYYMM of when it ended; ongoing/present uses a high value
  tagline: string;
  description: string;
  tags: string[];
  skills: string[];
  slug?: string;
}

export const projects: Project[] = [
  // ── Software ──────────────────────────
  {
    id: "musea",         title: "Musea",           category: "software", dates: "Jan - June 2026", sortDate: 202606, slug: "musea",
    tagline: "personalized AI museum tours, built with the Asian Art Museum",
    description: "Reimagining the museum visit through personalized AI curation.",
    tags: ["AI", "Design", "Culture"],
    skills: ["Next.js", "TypeScript", "Supabase", "Semantic Search", "Embeddings", "Pathfinding"],
  },
  {
    id: "xr-sw",         title: "XR Microscope",   category: "software", dates: "June - Sept 2025", sortDate: 202509, slug: "xr-microscope",
    tagline: "augmented reality for low-cost education",
    description: "An accessible XR microscope bridging curiosity and equipment in classrooms.",
    tags: ["XR", "Hardware", "Education"],
    skills: ["3D printing", "Fusion 360", "Arduino", "C++", "Unity", "ESP-32"],
  },
  {
    id: "me210-sw",      title: "Curl'y Fries", category: "software", dates: "Jan - March 2026", sortDate: 202603,
    tagline: "a fully autonomous curling robot, built in a 2.5 week sprint",
    description: "A fully autonomous robot for Stanford ME 210's curling competition.",
    tags: ["Robotics", "Autonomous", "ME 210"],
    skills: ["Fusion 360", "3D printing", "Arduino", "C++", "State machines", "Electronics"],
    slug: "me210",
  },
  {
    id: "spectral",      title: "Spectral Labs",   category: "software", dates: "June - Sept 2026", sortDate: 202609, slug: "spectral-labs",
    tagline: "ML research intern, AI for mechanical design",
    description: "ML research and engineering at a startup building AI for mechanical engineering design.",
    tags: ["ML", "CAD", "3D"],
    skills: ["Python", "PyTorch", "3D deep learning", "Point clouds", "CAD geometry", "Kinematics", "SolidWorks"],
  },
  {
    id: "lithography",   title: "Self-Supervised Learning for Lithography", category: "software", dates: "March - June 2026", sortDate: 202606, slug: "lithography",
    tagline: "masked autoencoders for hotspot detection",
    description: "Self-supervised learning to optimize lithography in semiconductor fabrication.",
    tags: ["ML", "Nanofabrication"],
    skills: ["PyTorch", "Self-supervised learning"],
  },
  {
    id: "curiosity",     title: "Curiosity Catalyst", category: "software", dates: "Feb 2026", sortDate: 202602, slug: "curiosity-catalyst",
    tagline: "an AI tutor, Plato the cat, that learns how you learn",
    description: "A 36-hour build: Plato, a curious cat that lives on your screen and deploys learning agents unprompted.",
    tags: ["Multi-agent", "EdTech", "TreeHacks"],
    skills: ["Multi-agent systems", "fetch.ai", "Gemini VLM", "Bayesian Knowledge Tracing", "OpenAI Realtime", "React"],
  },
  {
    id: "cs224n",        title: "Teaching LLMs to Teach", category: "software", dates: "Jan - March 2026", sortDate: 202603, slug: "llm-math-tutor",
    tagline: "compute-efficient, pedagogically grounded math tutoring",
    description: "Adaptive test-time compute and a pedagogical verifier to make smaller LLMs better, cheaper math tutors.",
    tags: ["NLP", "LLMs", "Education"],
    skills: ["PyTorch", "NLP", "LLMs", "Fine-tuning"],
  },

  // ── Hardware ──────────────────────────
  {
    id: "xr-hw",         title: "XR Microscope",   category: "hardware", dates: "June - Sept 2025", sortDate: 202509, slug: "xr-microscope",
    tagline: "augmented reality for low-cost education",
    description: "Building the physical XR microscope hardware for accessible classroom science.",
    tags: ["XR", "Fabrication", "Education"],
    skills: ["3D printing", "Fusion 360", "Arduino", "C++", "Unity", "ESP-32"],
  },
  {
    id: "me210-hw",      title: "Curl'y Fries", category: "hardware", dates: "Jan - March 2026", sortDate: 202603,
    tagline: "a fully autonomous curling robot, built in a 2.5 week sprint",
    description: "The mechanical and electrical system behind the autonomous curling robot.",
    tags: ["Robotics", "Mechanical", "ME 210"],
    skills: ["Fusion 360", "3D printing", "Arduino", "C++", "State machines", "Electronics"],
    slug: "me210",
  },
  {
    id: "octojet",       title: "OCTOJET",          category: "hardware", dates: "Sept - Dec 2026", sortDate: 202612, slug: "octojet",
    tagline: "a soft, octopus-inspired jet thruster driven by one balloon",
    description: "A compact soft robotic jet thruster for tight underwater spaces, built in ME 303: Soft Composites & Soft Robotics.",
    tags: ["Soft Robotics", "Bio-inspired", "ME 303"],
    skills: ["Abaqus FEA", "Ecoflex molding", "Fusion 360", "3D printing", "Hyperelastic modeling", "Fluid mechanics"],
  },
  {
    id: "lcrt",          title: "Lunar Crater Radio Telescope", category: "hardware", dates: "Jan - March 2026", sortDate: 202603, slug: "lunar-telescope",
    tagline: "reflector mesh prototypes for NASA JPL",
    description: "Designing, building, and testing reflector mesh prototypes for NASA JPL's Lunar Crater Radio Telescope in Stanford's Morphing Space Structures Lab.",
    tags: ["Space", "Structures", "Research"],
    skills: ["Deployable structures", "Prototyping", "Fusion 360", "3D printing", "Testing"],
  },
  {
    id: "jellyfish-hw",  title: "Soft Robotic Jellyfish", category: "hardware", dates: "May 2026", sortDate: 202605, slug: "jellyfish",
    tagline: "seven pneumatic silicone jellyfish, part robot, part sculpture",
    description: "A soft robot modeled on jellyfish locomotion, exploring bio-inspired underwater mobility.",
    tags: ["Soft Robotics", "Bio-inspired"],
    skills: ["Silicone", "Pneumatics", "Soft robotics", "Prototyping", "Fusion 360", "3D printing"],
  },
  {
    id: "me102",         title: "Pullback Car",     category: "hardware", dates: "Sept - Dec 2024", sortDate: 202412, slug: "pullback-car",
    tagline: "a wind-up pullback car, built through constant iteration",
    description: "A pullback car built in ME 102, exploring mechanism design through constant iteration.",
    tags: ["ME 102", "Mechanisms", "Prototyping"],
    skills: ["Prototyping", "Fusion 360", "Laser cutting"],
  },
  {
    id: "me103",         title: "The Modern Matka", category: "hardware", dates: "Sept - Dec 2025", sortDate: 202512, slug: "modern-matka",
    tagline: "machining a water jug from raw stock",
    description: "A machined matka built in ME 103 using the lathe, casting, bead blasting, and 3D printing.",
    tags: ["ME 103", "Lathe", "Machining"],
    skills: ["Lathe", "Casting", "Bead blasting", "Fusion 360", "3D printing", "Mill"],
  },

  // ── Design & Impact ───────────────────
  {
    id: "kiara",         title: "Kiara Kits",       category: "design-impact", dates: "Sept 2021 - present", sortDate: 209912, slug: "kiara-kits",
    tagline: "hands-on STEM kits that get young girls building",
    description: "Science and engineering kits for young girls, challenging who gets to be an engineer.",
    tags: ["Design", "Education", "Gender Equity"],
    skills: ["Product design", "STEM education", "Manufacturing", "Social impact"],
  },
  {
    id: "sensa",         title: "SENSA",            category: "design-impact", dates: "June 2025 - present", sortDate: 209912, slug: "sensa",
    tagline: "co-president of Stanford's social entrepreneurship club",
    description: "Stanford's social entrepreneurship club. Impact Labs co-founder and lead (2025-2026), Co-President (2026-2027).",
    tags: ["Entrepreneurship", "Community", "Leadership"],
    skills: ["Leadership", "Event production", "Program design", "Partnerships", "Community building"],
  },
  {
    id: "nisaba",        title: "Follow in Their Footsteps", category: "design-impact", dates: "June - Sept 2022", sortDate: 202209, slug: "follow-in-their-footsteps",
    tagline: "talk show for Nisaba Education",
    description: "A four-episode YouTube talk show highlighting women scientists, created for Nisaba Education.",
    tags: ["Storytelling", "Education", "Video"],
    skills: ["Hosting", "Scripting", "Video editing", "Social media"],
  },
  {
    id: "dfa",           title: "Design for Costa Rica Coral Restoration", category: "design-impact", dates: "Jan - June 2025", sortDate: 202506, slug: "costa-rica-coral",
    tagline: "tour guide training and youth programs for coral restoration in Uvita",
    description: "A Design for Extreme Affordability project with Costa Rica Coral Restoration, building community programs around the reef.",
    tags: ["Design", "Community", "Costa Rica"],
    skills: ["Need-finding", "Field research", "Co-design", "Program design", "Prototyping"],
  },

  // ── Creative ──────────────────────────
  {
    id: "jellyfish-cr",  title: "Soft Robotic Jellyfish", category: "creative", dates: "May 2026", sortDate: 202605, slug: "jellyfish",
    tagline: "seven pneumatic silicone jellyfish, part robot, part sculpture",
    description: "A soft robot as a living sculpture — bio-inspired, graceful, strange.",
    tags: ["Soft Robotics", "Art", "Bio-inspired"],
    skills: ["Silicone", "Pneumatics", "Soft robotics", "Prototyping", "Fusion 360", "3D printing"],
  },
  {
    id: "poetry",        title: "Poetry",           category: "creative", dates: "ongoing", sortDate: 209912, slug: "poetry",
    tagline: "poems about science, wonder, and being alive",
    description: "Poems about science, wonder, longing, and the strange beauty of being alive in a universe this large.",
    tags: ["Poetry", "Writing"],
    skills: ["Writing", "Poetry"],
  },
  {
    id: "treehouse",     title: "Flying Treehouse", category: "creative", dates: "Sept 2023 - present", sortDate: 209912, slug: "flying-treehouse",
    tagline: "sketch comedy from second graders' imaginations",
    description: "A sketch comedy group that teaches creative writing to second graders, then turns their stories into original skits.",
    tags: ["Sketch Comedy", "Teaching", "Theater"],
    skills: ["Acting", "Sketch comedy", "Teaching", "Improv"],
  },
  {
    id: "magazine",     title: "Footprints and Frontiers", category: "creative", dates: "Jan 2022 - Jan 2023", sortDate: 202301, slug: "footprints-and-frontiers",
    tagline: "chief editor of school magazine",
    description: "Restarted and rebranded my school's magazine, leading a team of more than 20.",
    tags: ["Editorial", "Leadership", "Design"],
    skills: ["Editing", "Leadership", "Design", "Writing"],
  },
];

export const categoryLabels: Record<Category, string> = {
  hardware:        "Hardware",
  software:        "Software",
  "design-impact": "Design & Impact",
  creative:        "Creative",
};
