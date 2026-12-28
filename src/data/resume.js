export const profile = {
  name: 'R. Kritika',
  title: 'Frontend Developer & UI/UX Designer',
  intro:
    'Electronics and Computer Engineering undergraduate working in frontend development and UI/UX design, building user-centric apps with React, JavaScript and Figma.',
  email: 'r.kritikaa2006@gmail.com',
  github: 'https://github.com/r-kritika',
  linkedin: 'https://linkedin.com/in/rkritika',
  resumeFile: '/R_Kritika_Resume.pdf',
};

export const projects = [
  {
    name: 'Corner',
    subtitle: 'Creative portfolio platform',
    date: 'Mar 2026',
    team: 'Team of three',
    summary:
      'A GitHub-inspired portfolio platform where creatives showcase projects, track progress and receive structured feedback.',
    points: [
      'Owned the React and Vite frontend architecture: responsive layouts, routing, reusable components and state management.',
      'Implemented a cohesive brutalist-editorial design system.',
      'Built authentication, personalised feeds, artist profiles, project search, appreciations and follows.',
    ],
    tech: ['React', 'Vite', 'JavaScript', 'Node.js', 'MongoDB'],
    screenshot: '/corner-screenshot.png',
    screenshotAlt: 'A project page in Corner, with a cover image, gallery and creator card',
    links: [
      { label: 'Source code', url: 'https://github.com/r-kritika/corner' },
    ],
  },
  {
    name: 'AWARE',
    subtitle: 'Obstacle detection for visually impaired users',
    date: 'Nov 2025',
    team: 'Team of two',
    summary:
      'A real-time assistive app that detects surrounding objects and gives spoken feedback to support navigation.',
    points: [
      'Fine-tuned and trained a YOLOv5 object detection model on a custom dataset.',
      'Integrated real-time inference using Python and OpenCV.',
      'Designed the accessible Streamlit interface, integrated the detection pipeline and contributed to testing.',
    ],
    tech: ['Python', 'YOLOv5', 'OpenCV', 'Streamlit'],
    screenshot: null,
    links: [
      { label: 'Source code', url: 'https://github.com/r-kritika/Aware' },
    ],
  },
];

export const experience = [
  {
    role: 'Incoming React.js Web Development Intern',
    company: 'Sacnilk Technologies Pvt. Ltd.',
    period: 'Dec 2026 – Mar 2027',
    points: [],
  },
];

export const skills = [
  { group: 'Frontend', items: ['React', 'JavaScript', 'HTML/CSS', 'Vite', 'Responsive design'] },
  {
    group: 'UI/UX design',
    items: ['Wireframing', 'Prototyping', 'Design systems', 'User research', 'Accessibility-focused design'],
  },
  { group: 'Backend & data', items: ['Node.js', 'MongoDB', 'SQL'] },
  { group: 'Tools', items: ['Git/GitHub', 'Figma', 'Canva', 'Vercel'] },
];

export const education = [
  {
    school: 'Amrita Vishwa Vidyapeetham, Kerala',
    qualification: 'B.Tech in Electronics and Computer Engineering',
    period: '2023 – 2027',
  },
  {
    school: 'Atomic Energy Central School No. 4, Rajasthan',
    qualification: 'Senior Secondary Education',
    period: '2014 – 2023',
  },
];

export const certifications = [
  { title: 'Design Thinking', detail: 'Infosys Springboard, Nov 2025' },
  {
    title: 'Android Development using Jetpack Compose',
    detail: 'VIDYUT 2025, Amrita Vishwa Vidyapeetham, May 2025',
  },
];

export const volunteering = [
  {
    title: 'Student Social Responsibility Initiative',
    detail: 'Session on inclusion and empathy for 35 eleventh-grade students at a government school, Trivandrum, Nov 2025',
  },
  { title: 'SRISHTI 2025', detail: 'Volunteering and coordination for the Kerala State Hackathon' },
  { title: 'Amritavarsham 2025 Exhibition', detail: 'Original artwork made from recycled drink wrappers' },
  { title: 'Vidyut ’25', detail: 'Session coordination and technical support, Blender workshop' },
];
