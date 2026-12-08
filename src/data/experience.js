export const experience = [
  {
    role: 'Software Engineer',
    company: 'AitchTech',
    location: 'Bahawalpur, Pakistan',
    period: 'Jul 2024 – Present',
    products: [
      {
        name: 'DaftarHub',
        type: 'Agency management SaaS',
        lead: true,
        points: [
          'Led a team of 4 engineers (2 backend, 2 frontend) to deliver an end-to-end SaaS platform now used to run our own agency.',
          'Covers projects, workload, time tracking, attendance, leave and payroll.',
          'Built a RAG pipeline over company policies and user guides to answer policy and portal-navigation questions.',
          'Implemented role-based access control, an encrypted client password vault with access auditing, and project profitability dashboards.',
        ],
        stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Supabase', 'RAG'],
      },
      {
        name: 'VaultX',
        type: 'Blockchain-based NFT platform',
        points: [
          'Integrated Privy Wallet for secure wallet connection and user authentication.',
          'Implemented transaction signing and on-chain submission for secure data storage.',
          'Replaced Zustand with SWR, improving data fetching, caching and revalidation.',
        ],
        stack: ['React', 'Privy', 'SWR', 'REST APIs', 'Web3'],
      },
      {
        name: 'Magnt',
        type: 'Enterprise AI chat application',
        points: [
          'Built 6 interactive chart types (line, bar, pie, donut, graph, dot) with Vega.',
          'Engineered a 3-theme system (light, dark, Magnt-branded) from scratch.',
          'Delivered bilingual LTR/RTL layouts for English and Arabic.',
        ],
        stack: ['React', 'Vega', 'Theming', 'i18n / RTL'],
      },
    ],
  },
];

export const education = {
  degree: 'BS Computer Science',
  school: 'The Islamia University of Bahawalpur',
  notes: [
    'Appreciation certificate as Designer/Editor, IUB Publication Society',
    'Shield in recognition of contribution to the BLCF',
  ],
};
