export const SITE = {
  url: 'https://raphaelmouravieff.github.io',
  name: 'Raphaël Mouravieff',
  tagline: 'llm agents · structured data · paris',
  description:
    'Raphaël Mouravieff, PhD in NLP (Sorbonne University, 2025). Research on LLM agents over structured data (tables, SQL) and agent evaluation. Publications at ACL 2024 and Findings of ACL 2025.',
  linkedin: 'https://www.linkedin.com/in/raphael-mouravieff-ai-machine-learning/',
  /** GoatCounter site code (<code>.goatcounter.com). Empty = no page counter. */
  goatcounter: 'raphaelmouravieff',
};

export const CONTACTS = [
  { label: 'github', href: 'https://github.com/RaphaelMouravieff' },
  { label: 'scholar', href: 'https://scholar.google.com/citations?user=PtV524cAAAAJ' },
  { label: 'orcid', href: 'https://orcid.org/0009-0009-9967-9925' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/raphael-mouravieff-ai-machine-learning/' },
  { label: 'rss', href: '/index.xml' },
];

export const PROFILES = [
  { label: 'ORCID', href: 'https://orcid.org/0009-0009-9967-9925' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=PtV524cAAAAJ' },
  { label: 'Semantic Scholar', href: 'https://www.semanticscholar.org/author/2284868941' },
  { label: 'DBLP', href: 'https://dblp.org/pid/371/1079' },
  { label: 'HAL', href: 'https://hal.science/search/index/?q=authIdHal_s:raphael-mouravieff' },
  { label: 'OpenReview', href: 'https://openreview.net/profile?id=~Rapha%C3%ABl_Mouravieff1' },
  { label: 'GitHub', href: 'https://github.com/RaphaelMouravieff' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/raphael-mouravieff-ai-machine-learning/' },
];

/** The four things on the home page. Keep it to four. */
export const SELECTED_WORK = [
  {
    tag: 'tool',
    title: 'sql-sanity',
    href: 'https://github.com/RaphaelMouravieff/sql-sanity',
    blurb: 'Flags SQL that runs fine but returns the wrong number. Works as an agent skill (Claude Code, Codex, Cursor) or a CLI.',
  },
  {
    tag: 'audit',
    title: 'Can we trust AI benchmark scores?',
    href: '/posts/ai-benchmark-scores/',
    blurb: 'What independent audits found when they tried to break the best-known agent benchmarks.',
  },
  {
    tag: 'acl 2024',
    title: 'Partial execution for table QA',
    href: 'https://aclanthology.org/2024.acl-long.564/',
    blurb: 'Decompose the question, let a SQL engine do the exact part: an early tool-using agent over tables.',
  },
  {
    tag: 'acl 2025',
    title: 'Structural deep encoding for table QA',
    href: 'https://aclanthology.org/2025.findings-acl.121/',
    blurb: 'Keep rows and columns intact inside the transformer, with sparse attention between related cells.',
  },
];

export const PUBLICATIONS = [
  {
    title: 'DQE: Génération de données diversifiées par agents pour le question-réponse sur tables',
    year: 2026,
    authors: 'R. Mouravieff, T. Herserant, A. Satouf, H. Amadou Boubacar, P. Piantanida, V. Guigue, S. Lamprier, B. Piwowarski',
    venue: 'CORIA-TALN 2026',
    links: [{ label: 'pdf', href: 'https://talnarchives.atala.org/ateliers/2026/CORIA/30018.pdf' }],
  },
  {
    title: 'Structural Deep Encoding for Table Question Answering',
    year: 2025,
    authors: 'R. Mouravieff, B. Piwowarski, S. Lamprier',
    venue: 'Findings of ACL 2025',
    links: [
      { label: 'project page', href: '/Structural-Deep-Encoding-for-Table-Question-Answering/' },
      { label: 'paper', href: 'https://aclanthology.org/2025.findings-acl.121/' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2503.01457' },
      { label: 'doi', href: 'https://doi.org/10.18653/v1/2025.findings-acl.121' },
      { label: 'code', href: 'https://github.com/RaphaelMouravieff/TabStruct' },
    ],
  },
  {
    title: 'Deep Learning Approaches for Improving Generalization in Table Question-Answering',
    year: 2025,
    authors: 'R. Mouravieff',
    venue: 'PhD thesis, Sorbonne Université, defended 1 December 2025 · advisors B. Piwowarski, S. Lamprier',
    links: [
      { label: 'theses.fr', href: 'https://theses.fr/2025SORUS702' },
      { label: 'HAL', href: 'https://hal.science/tel-05880964' },
      { label: 'doi', href: 'https://doi.org/10.70675/3a425837z03b4z4d20za172zf060def54a12' },
    ],
  },
  {
    title: 'Sparse Attention for Tabular QA: A Must-Have for Robust Table Encoding',
    year: 2025,
    authors: 'R. Mouravieff, T. Luiggi, B. Piwowarski',
    venue: 'ELLIS workshop on Representation Learning and Generative Models for Structured Data',
    links: [],
  },
  {
    title: 'Learning Relational Decomposition of Queries for Question Answering from Tables',
    year: 2024,
    authors: 'R. Mouravieff, B. Piwowarski, S. Lamprier',
    venue: 'ACL 2024 (long paper)',
    links: [
      { label: 'project page', href: '/Learning-Relational-Decomposition-of-Queries-for-Question-Answering-from-Tables/' },
      { label: 'paper', href: 'https://aclanthology.org/2024.acl-long.564/' },
      { label: 'doi', href: 'https://doi.org/10.18653/v1/2024.acl-long.564' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2402.13288' },
      { label: 'code', href: 'https://github.com/RaphaelMouravieff/Partial-Exec' },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'Research Scientist',
    org: 'Polynom, Paris',
    when: '2026',
    note: 'Agentic self-service BI (text-to-SQL, semantic views, agent evaluation), agentic transformation advisory, explanatory ML for demand substitution.',
  },
  { role: 'PhD researcher', org: 'MLIA, ISIR, Sorbonne Université', when: '2022 – 2025' },
  { role: 'Earlier', org: 'EDF, Banque de France, CREST', when: '2018 – 2021' },
];

export const EDUCATION = [
  { what: 'PhD in Computer Science, Sorbonne Université', when: '2025' },
  { what: 'MSc Data Science, Institut Polytechnique de Paris', when: '2022' },
  { what: 'Engineering degree, ENSAI', when: '2021' },
  { what: 'BSc Economics, MSc Statistics & Econometrics, Université Paris 1 Panthéon-Sorbonne', when: '2019' },
];

/** Extra non-post entries for the writing list. */
export const EXTRA_WRITING = [
  {
    date: new Date('2026-12-10'),
    title: 'LLM agents over structured data: a research overview',
    href: '/research/llm-agents-structured-data/',
    lang: 'en' as const,
  },
];
