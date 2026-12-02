export const profile = {
  name: 'Harsh Raj',
  role: 'AI / Software Engineer',
  location: 'Pune, India',
  email: 'rajharsh71018@gmail.com',
  phone: '+916203367789',
  linkedin: 'https://linkedin.com/in/harsh-raj-4b803125a',
  github: 'https://github.com/Harshraj7718',
  resume: '/assets/Harsh_Raj_Resume.pdf',
};

export const skills = [
  'PYTHON', 'TYPESCRIPT', 'FASTAPI', 'NEXT.JS', 'REACT', 'LANGGRAPH',
  'RAG', 'FAISS', 'POSTGRESQL', 'DOCKER', 'AWS', 'SYSTEM DESIGN',
];

export const stackRow1 = ['Python', 'TypeScript', 'FastAPI', 'Next.js', 'React', 'PostgreSQL', 'SQLAlchemy', 'Docker', 'AWS', 'Vercel'];
export const stackRow2 = ['LangGraph', 'LangChain', 'RAG', 'FAISS', 'Hugging Face', 'Embeddings', 'Tool Calling', 'Pytest', 'JWT · RBAC', 'CI/CD'];

export const experience = [
  {
    when: 'MAY 2025 — PRESENT',
    where: 'PUNE',
    role: 'AI ENGINEER',
    org: 'CROCCLE',
    stack: 'NLP · HUGGING FACE · SENTENCE EMBEDDINGS · FAISS',
    points: [
      ['Work on the NLP pipeline behind voice & typed search — intent recognition is ', '~20% more accurate', ' than the old keyword matching.'],
      ['Designed and tested intent-classification models with Hugging Face Transformers, cutting irrelevant results on the busiest query types.'],
      ['Moved search from keyword lookups to ', 'semantic search', ' with sentence embeddings + FAISS.'],
      ['Added structured data & schema markup so AI search engines index our content faster.'],
    ],
  },
  {
    when: 'JUL 2026 — PRESENT',
    where: 'FREELANCE',
    role: 'FULL-STACK DEVELOPER',
    org: 'BOOKLYNK EV',
    stack: 'NEXT.JS · REACT · TYPESCRIPT · FASTAPI · POSTGRESQL · SQLALCHEMY · ALEMBIC · DOCKER · RAILWAY · VERCEL',
    points: [
      ['', 'Only developer on the product', ' — designed the UI, wrote frontend & backend, Dockerised and deployed it. Live, with real customers.'],
      ['Separate portals for investors, riders, businesses & admins on one FastAPI + PostgreSQL backend — bookings, trips, fleets, earnings, payments, KYC.'],
      ['JWT login + role-based access so every user sees only their own investments, vehicles and earnings.'],
      ['Rider app in React.js with maps, QR scanning and push notifications.'],
    ],
  },
  {
    when: 'MAY 2026',
    where: 'FREELANCE',
    role: 'FULL-STACK DEV & UI DESIGNER',
    org: 'FRICTION CHARGE',
    stack: 'NEXT.JS · REACT · TYPESCRIPT · FASTAPI · POSTGRESQL · VERCEL',
    points: [
      ['Designed and built the company website solo — first mockups to going live. Friction Charge runs DC fast-charging stations across India.'],
      ['Walks franchise partners through charger plans, the network & the tech, with a plan comparison and a network map.'],
      ['Enquiry form for partner leads, plus SEO tags and image optimisation for fast loads.'],
    ],
  },
  {
    when: 'AUG 2022 — MAY 2026',
    where: 'CGPA 8.5',
    role: 'B.TECH, CSE',
    org: 'IIIT PUNE',
    stack: 'DSA · OOP · DBMS · OS · COMPUTER NETWORKS · SYSTEM DESIGN',
    points: [['Ranked in the ', 'top 1.5% of JEE 2022', ' among 1M+ candidates nationwide.']],
  },
];

export const projects = [
  {
    n: '01', name: ['BOOKLYNK', 'EV'], tone: 'navy', href: 'https://booklynkev.com',
    img: '/assets/work/booklynk-ev.png', caption: 'one-man army: designed, built & still running an EV fleet platform.', alt: 'A 1910s electric car being charged outside a wooden garage',
    kind: 'FREELANCE', status: 'LIVE', sub: 'an EV rental & fleet platform',
    note: 'one-man army — designed, built, deployed and still maintaining it. real customers.',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Docker'],
    stat: '4', statLabel: 'portals · one backend',
  },
  {
    n: '02', name: ['CROCCLE', 'SEARCH'], tone: 'cream', href: '#experience',
    img: '/assets/work/croccle-search.jpg', caption: 'taught a search bar to understand what people actually mean.', alt: 'Clerks sorting index cards at the Library of Congress card division',
    kind: 'FULL-TIME', status: 'IN PROD', sub: 'semantic search that gets intent',
    note: 'moved keyword lookups to sentence embeddings + FAISS on a conversational search product.',
    tags: ['NLP', 'Transformers', 'FAISS'],
    stat: '+20%', statLabel: 'intent accuracy',
  },
  {
    n: '03', name: ['AIVORA'], tone: 'navy', href: 'https://aivora-sooty-sigma.vercel.app',
    img: '/assets/work/aivora.jpg', caption: 'keeping an eye on what the AIs say about your brand.', alt: 'A 1940s radar operator in headphones watching his scope',
    kind: 'PRODUCT', status: 'LIVE', sub: 'AI visibility, tracked',
    note: 'SEO, but for AI answers — how often do ChatGPT, Gemini, Claude & Perplexity mention your brand?',
    tags: ['Next.js', 'TypeScript', 'Claude API'],
    stat: '4', statLabel: 'AI engines tracked',
  },
  {
    n: '04', name: ['FRICTION', 'CHARGE'], tone: 'cream', href: 'https://frictioncharge.com',
    img: '/assets/work/friction-charge.jpg', caption: 'first mockup to live site for DC fast-charging. solo.', alt: 'Nikola Tesla seated in his lab as huge electric sparks arc overhead',
    kind: 'FREELANCE', status: 'LIVE', sub: 'DC fast-charging, across India',
    note: 'first mockup to going live, solo — plan comparison, network map and a partner enquiry flow.',
    tags: ['Next.js', 'React', 'SEO', 'UI Design'],
    stat: '1', statLabel: 'designer + developer',
  },
  {
    n: '05', name: ['AUTOSTREAM', 'AI AGENT'], tone: 'navy', href: 'https://github.com/Harshraj7718',
    img: '/assets/work/autostream.png', caption: 'an agent that reads the docs before it opens its mouth.', alt: 'Engineers re-wiring the ENIAC computer in the 1940s',
    kind: 'AI AGENT', status: 'GITHUB', sub: 'an agent that reads before it talks',
    note: 'LangGraph agent that pulls context from a FAISS index before Gemini answers, with a Pytest eval set.',
    tags: ['LangGraph', 'Gemini', 'RAG', 'Pytest'],
    stat: 'RAG', statLabel: 'grounded answers',
  },
  {
    n: '06', name: ['AGENTIC', 'CHATBOT'], tone: 'cream', href: 'https://github.com/Harshraj7718',
    img: '/assets/work/agentic-chatbot.jpg', caption: 'plain english in. safe database ops out.', alt: 'Three men patching cables on a portable telephone switchboard',
    kind: 'AI AGENT', status: 'GITHUB', sub: 'plain english → safe CRUD',
    note: 'turns natural-language requests into validated create / read / update / delete on PostgreSQL.',
    tags: ['FastAPI', 'LangChain', 'PostgreSQL'],
    stat: 'CRUD', statLabel: 'from plain english',
  },
];

export const faqs = [
  ['HOW SOON ARE YOU READY TO START?', "yesterday. my laptop's already open."],
  ['HOW LONG HAVE YOU BEEN IN THE GAME?', "1+ years shipping AI & full-stack products to real users. before that, top 1.5% in JEE among 1M+ — so i've been competing for a while."],
  ['WHO SHOULD NOT HIRE YOU?', 'if you want someone who waits for a ticket before thinking, i\'m not your guy. i ask "why" a lot, and i\'ll push back when something doesn\'t make sense.'],
  ["WHAT'S THE FASTEST WAY TO GET YOUR BEST WORK?", "a hard problem, a clear goal and blunt feedback. give me ownership and get out of the way — i'll come back with something running."],
  ['WHAT MAKES YOU DANGEROUS?', 'full-stack + AI. ui, apis, databases, deployment, LLMs — one person, zero hand-offs.'],
  ['WHAT DO YOU STILL SUCK AT?', "leaving working code alone. if it works, i'll want to make it faster. dangerous as a fresh repo and a free weekend."],
];
