// Global site settings. Edit these first.
export const site = {
  name: 'Zanubia',
  fullName: 'Zanubia De Pasquale',
  tagline: 'Here to learn, enjoy and ask questions.',
  description:
    'Personal site of Zanubia: robotics, graphs, space and the projects I build to figure out what comes next.',
  email: 'zanubiadp@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/zanubia-de-pasquale/',
    github: 'https://github.com/zanubiadp',
  },
  // Optional: AI chat with your CV (third-party). Set to '' to hide the section.
  cvChatUrl: 'https://www.chatbase.co/chatbot-iframe/1g9ZBk-Btl6Y7L0X4Pfbd',
  // Seed interests for the home-page graph. Blog topics and project tags are added automatically.
  interests: ['Robotics', 'Graph theory', 'Networks', 'Space', 'Earth observation', 'Control theory'],
  // How your interests relate to each other (edges between interest nodes).
  interestLinks: [
    ['Robotics', 'Control theory'],
    ['Graph theory', 'Networks'],
    ['Space', 'Earth observation'],
    ['Robotics', 'Space'],
    ['Networks', 'Space'],
  ] as [string, string][],
};

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/experience/', label: 'Experience' },
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
];
