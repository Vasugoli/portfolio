import type { PortfolioData } from '../types/portfolio';

const baseUrl = import.meta.env.BASE_URL;

const portfolioData: PortfolioData = {
  name: 'VASU.GOLI',
  copyrightName: 'Vasu Goli',
  role: 'Software Engineer',
  email: 'vasugoli205@gmail.com',
  resumePath: `${baseUrl}vasu_full_stack_resume___.pdf`,
  repositoriesUrl: 'https://github.com/Vasugoli?tab=repositories',
  introLines: [
    { before: 'I build things for the web.' },
    {
      before: 'From ',
      italic: 'APIs to interfaces',
      middle: ', sometimes I make them ',
      secondItalic: 'move.',
    },
  ],
  headerLinks: [
    { label: 'GitHub', href: 'https://github.com/Vasugoli', external: true },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/goli-vasu-7769bb2b9/',
      external: true,
    },
    { label: 'X', href: 'https://x.com/vasu00658', external: true },
    {
      label: 'Resume',
      href: `${baseUrl}vasu_full_stack_resume___.pdf`,
      external: true,
    },
  ],
  profileRows: [
    { label: 'Role', value: 'Software Engineer' },
    { label: 'Location', value: 'India' },
    { label: 'Local time', value: '00:00:00 IST', kind: 'clock' },
    { label: 'Focus', value: 'Full Stack, System Design' },
    { label: 'Languages', value: 'TypeScript, Python, Java' },
    { label: 'Interests', value: 'AI, Automation, Open Source' },
    { label: 'Status', value: 'Open to opportunities' },
  ],
  projects: [
    {
      id: 'studyhub',
      name: 'StudyHub',
      summaryTech: ['React', 'Express', 'MongoDB'],
      fullStack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      description:
        'Collaborative learning platform that empowers students to manage tasks, share notes, and join study groups, with an integrated leaderboard system.',
      repoUrl: 'https://github.com/Vasugoli/studyHub',
      previewImage: `${baseUrl}previews/studyhub.svg`,
      previewAlt: 'StudyHub workspace wireframe preview',
    },
    {
      id: 'campusfinds',
      name: 'CampusFinds',
      summaryTech: ['React', 'Express', 'MongoDB'],
      fullStack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      description:
        'Platform for students to post, track, and recover lost items on campus with a clean UI and simple flows.',
      repoUrl: 'https://github.com/Vasugoli/campusFinds',
      previewImage: `${baseUrl}previews/campusfinds.svg`,
      previewAlt: 'CampusFinds lost and found wireframe preview',
    },
    {
      id: 'classtrack',
      name: 'ClassTrack',
      summaryTech: ['React', 'TypeScript'],
      fullStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'MongoDB'],
      description:
        'Full-stack web application that automates attendance tracking with geolocation verification and code verification.',
      repoUrl: 'https://github.com/Vasugoli/classTrack',
      previewImage: `${baseUrl}previews/classtrack.svg`,
      previewAlt: 'ClassTrack attendance wireframe preview',
    },
  ],
  techStack: [
    { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Node.js', 'Express'] },
    { category: 'Database', items: ['MongoDB'] },
    { category: 'Animation', items: ['Anime.js'] },
    { category: 'Tools', items: ['Git', 'GitHub', 'Vite'] },
  ],
  education: [
    {
      id: 'srkr',
      institution: 'SRKR Engineering College',
      location: 'Bhimavaram, India',
      expectedGraduation: '2027',
      cgpa: 'CGPA 7.6/10',
      detailsNote: 'Expected graduation 2027',
    },
  ],
  currently: [
    { label: 'Building', value: 'Personal Portfolio' },
    { label: 'Learning', value: 'System Design' },
    { label: 'Exploring', value: 'AI & Automation' },
    { label: 'Looking for', value: 'Internship Opportunities' },
  ],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/Vasugoli', external: true },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/goli-vasu-7769bb2b9/',
      external: true,
    },
    { label: 'X', href: 'https://x.com/vasu00658', external: true },
  ],
};

export default portfolioData;
