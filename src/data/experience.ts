// Your timeline. Newest first. type: 'work' | 'education'
export const timeline = [
  {
    type: 'work',
    period: '20XX – now',
    title: 'Your current role',
    org: 'Company',
    place: 'City, Country',
    description: 'Placeholder. What you own, what you shipped, and one measurable result.',
  },
  {
    type: 'education',
    period: '20XX – 20XX',
    title: 'Your degree',
    org: 'University',
    place: 'City, Country',
    description: 'Placeholder. Focus, thesis title, and anything you are proud of.',
  },
] as const;

export const skills = [
  'Python', 'C++', 'ROS 2', 'MATLAB', 'Simulink', 'Control theory',
  'Kinematics', 'Machine learning', 'Git', 'Linux', 'Docker', 'LaTeX',
];
