export const company = {
  name: "Zentra Solutions",
  founder: "Andrews Lartey",
  address: "Apolonia Rd, Afienya, Accra, Ghana",
  email: "hello@zentrasolutions.com",
  phone: "+233 00 000 0000",
};

export const services = [
  { icon: "Globe", title: "Web Development", text: "Fast, modern websites and web platforms built to convert, from landing pages to full SaaS products." },
  { icon: "Smartphone", title: "Mobile App Development", text: "Cross-platform iOS and Android apps with polished interfaces and reliable performance." },
  { icon: "Sparkles", title: "AI Solutions", text: "AI assistants, smart search and automation that put modern models to work for your business." },
  { icon: "Cloud", title: "Cloud & Backend", text: "Secure APIs, databases and cloud infrastructure that scale as your users grow." },
  { icon: "Palette", title: "UI/UX Design", text: "Research-led product design, wireframes and design systems people enjoy using." },
  { icon: "Wrench", title: "IT Consulting & Support", text: "Technology strategy, digital transformation and ongoing maintenance for growing teams." },
] as const;

export const projects = [
  {
    name: "Med Pilot AI",
    status: "In active development",
    url: "https://med-pilot-ai.ai.studio",
    tags: ["AI", "HealthTech", "EdTech"],
    summary:
      "An AI co-pilot for Ghanaian healthcare professionals and students: instant answers grounded in Ghana's Standard Treatment Guidelines, plus pharmacy learning modules and practice tests.",
    features: [
      "AI search and Q&A over Ghana Standard Treatment Guidelines",
      "AI-generated clinical cases for practice",
      "Pharmacy learning modules, courses and progress tracking",
      "Practice tests, drug practice and a credits system with mobile-money payments",
    ],
  },
  {
    name: "Med Pilot AI — Platform API",
    status: "Live",
    url: "https://med-pilot-ai-v2.lovable.app",
    tags: ["API", "Backend", "AI"],
    summary:
      "The engine behind Med Pilot AI: one HTTP API powering guideline retrieval, AI chat, clinical cases, learning content, tests and credits for any frontend.",
    features: [
      "Vector search over clinical guidelines",
      "Streaming AI chat endpoints",
      "Learning, tests and credits endpoints",
      "Payment integration for Ghanaian users",
    ],
  },
] as const;
