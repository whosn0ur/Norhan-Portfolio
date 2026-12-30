// All of Norhan's portfolio content lives here.
// Edit this file to update every design at once.

export const profile = {
  name: 'Norhan Hazem',
  first: 'Norhan',
  role: 'Aspiring Data Analyst',
  headline: 'Computer Science student · Minor in Data Science & Analytics',
  location: 'Cairo, Egypt',
  status: 'Completed internship at VOIS-Legal · open to data analyst roles',
  summary:
    'Fourth-year Computer Science student at Misr International University with a minor in Data Science & Analytics. I work with Power BI, Excel and SQL to turn raw data into clear answers, and I build Microsoft Copilot agents that make everyday workflows faster.',
  email: 'norhanhazem188@gmail.com',
  linkedin: 'https://linkedin.com/in/norhan-hazem',
  github: 'https://github.com/whosn0ur',
  // Put her CV at public/Norhan_Hazem_CV.pdf to enable the download button.
  cv: '/Norhan_Hazem_CV.pdf',
}

export const stats = [
  { value: '15+', label: 'Certificates', detail: 'AWS, IBM, Microsoft, Huawei, Red Hat' },
  { value: '1st', label: 'Place', detail: 'MSP/MIU Software Development Competition' },
  { value: '30', label: 'Films translated', detail: 'Delivered on tight deadlines' },
  { value: '3', label: 'Languages', detail: 'Arabic, English, German (A2)' },
]

export const skillGroups = [
  {
    id: 'data',
    title: 'Data & Analytics',
    items: ['Power BI', 'Advanced Excel', 'SQL', 'Data cleansing', 'Data visualization', 'Data analysis', 'Data mining & BI'],
  },
  {
    id: 'ai',
    title: 'AI',
    items: ['Microsoft Copilot agents', 'Generative AI', 'Machine learning', 'Deep learning', 'Neural networks', 'IBM Watson', 'AI ethics'],
  },
  {
    id: 'code',
    title: 'Programming',
    items: ['C++', 'Java', 'SQL', 'Web development', 'Databases', 'Visual Studio', 'Microsoft App Maker'],
  },
  {
    id: 'cloud',
    title: 'Cloud & Systems',
    items: ['AWS', 'Cloud security', 'Linux / RHEL', 'Docker', 'Virtualization', 'Computer networks'],
  },
  {
    id: 'pm',
    title: 'Project & Soft Skills',
    items: ['Project management', 'Risk & scope', 'Stakeholder management', 'Communication', 'Problem solving', 'Leadership'],
  },
]

// Tools shown as the headline toolkit
export const toolkit = ['Power BI', 'Excel', 'SQL', 'Copilot', 'AWS', 'Java', 'C++']

export const projects = [
  {
    title: 'Wein? (وين؟)',
    category: 'Web',
    badge: 'New',
    summary: 'Bilingual (English/Arabic) daily place-guessing game: watch the photo zoom out, name the place and collect passport stamps.',
    impact: 'A new place to guess every day',
    tags: ['React', 'TypeScript', 'Supabase', 'Vercel'],
    code: 'https://github.com/whosn0ur/Wein--Game',
live: 'https://wein-game.vercel.app/',
  },
  {
    title: 'Masar (مسار)',
    category: 'Web',
    badge: 'New',
    summary: 'Mobile-first, bilingual route planner for Cairo bus drivers, with stops on a Leaflet map and the next stop opening in Google Maps.',
    impact: 'Orders stops to reduce backtracking',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Leaflet'],
    code: 'https://github.com/whosn0ur/Masar-Route-System',
live: 'https://masar-route-system.vercel.app/',
  },
  {
    title: 'MIU-Eats',
    category: 'Web',
    badge: '1st place',
    summary:
      'University food-menu website, built under MSP Club supervision, that makes campus food options and menus easy for students to browse.',
    impact: 'Won 1st place at the MSP/MIU Software Development Competition',
    tags: ['Web development', 'UI', 'Team project'],
  },
  {
    title: 'Copilot Agents at VOIS-Legal',
    category: 'Data & AI',
    badge: 'Internship',
    summary:
      'Microsoft Copilot agents for EU funding research and ESG quality checking, plus improvements to a risk analysis agent.',
    impact: 'Built and tested during a six-month internship',
    tags: ['Microsoft Copilot', 'AI agents', 'Automation'],
  },
  {
    title: 'Library Management System',
    category: 'Software',
    badge: '−20% search time',
    summary: 'C++ application that manages 500+ records, with optimized search and retrieval.',
    impact: '20% faster search retrieval across 500+ records',
    tags: ['C++', 'Data structures', 'Algorithms'],
  },
  {
    title: 'Patient Information System',
    category: 'Data & AI',
    badge: 'Database',
    summary: 'Database interface for sensitive patient records with full CRUD operations and data-integrity checks.',
    impact: 'Reliable, consistent records for sensitive data',
    tags: ['SQL', 'Databases', 'Data integrity'],
  },
  {
    title: 'Petal & Pearl',
    category: 'Web',
    badge: 'Live',
    summary: 'Beauty e-commerce store with product pages, cart, checkout, wishlist and a user dashboard.',
    impact: 'Full-stack Node.js app with an MVC structure',
    tags: ['Node.js', 'Express', 'HTML/CSS'],
    live: 'https://petal-and-pearl-fawn.vercel.app',
    code: 'https://github.com/whosn0ur/Petal-And-Pearl',
  },
  {
    title: "Lumière's Lounge",
    category: 'Web',
    badge: 'Live',
    summary: 'Website for a lounge with dining and movie pages, plus an admin page.',
    impact: 'Deployed on Vercel',
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://lumiereslounge123.vercel.app',
    code: 'https://github.com/whosn0ur/lumiereslounge_123',
  },
  {
    title: 'Dr. Hazem Clinic',
    category: 'Web',
    badge: 'Live',
    summary: 'Portfolio website for a medical clinic presenting the doctor, services and contact details.',
    impact: 'Deployed on Vercel',
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://dr-hazem-portfolio-clinic.vercel.app',
    code: 'https://github.com/whosn0ur/Dr-Hazem-Portfolio-Clinic',
  },
  {
    title: 'Java Applications',
    category: 'Software',
    badge: '4 apps',
    summary: 'Booking system, recruitment system, delivery app and an interactive Hangman game.',
    impact: 'Object-oriented design across four applications',
    tags: ['Java', 'OOP'],
  },
]

export const projectCategories = ['All', 'Data & AI', 'Web', 'Software']

export const experience = [
  {
    role: 'Work Experience Associate',
    org: 'VOIS-Legal',
    period: 'Jul – Dec 2026',
    points: [
      'Developed and tested Microsoft Copilot agents for EU funding research and ESG submission quality checking.',
      'Researched Scope 2 emissions strategies and Horizon Europe funding opportunities.',
      'Analysed training completion data and prepared Excel reports.',
      'Built SharePoint experiences for employee engagement and compliance awareness.',
    ],
  },
  {
    role: 'Movie Translator',
    org: 'Project-based',
    period: 'Freelance',
    points: ['Translated 30 movies within a short period, delivering accurate translations under tight timelines.'],
  },
  {
    role: 'Board Member & Volunteer',
    org: 'MSP & ACPC, MIU',
    period: 'University clubs',
    points: ['Contributed to university club activities, events and initiatives.'],
  },
  {
    role: 'Volunteer Tutor & Community Volunteer',
    org: 'Community',
    period: 'Volunteering',
    points: [
      'Taught introductory pseudocode to younger students.',
      'Helped a charity distribute food and clothing to orphans.',
    ],
  },
]

export const education = {
  school: 'Misr International University (MIU)',
  degree: 'B.Sc. Computer Science',
  minor: 'Minor in Data Science & Analytics',
  year: 'Fourth year',
  coursework: [
    'Data Mining & Business Intelligence',
    'Selected Topics in Data Science',
    'Database Management Systems',
    'Data Structures & Algorithms',
    'Algorithms Analysis & Design',
    'Management Information Systems',
    'Software Engineering',
    'Discrete Math & Linear Algebra',
  ],
  extra: 'IGCSE: Computer Science and ICT',
}

export const certificationGroups = [
  {
    title: 'Data & AI',
    items: [
      'Udemy · Master Microsoft Power BI: Beginner to Data Analyst Pro',
      'Data Analytics using Power BI',
      'IBM SkillsBuild · Data Fundamentals',
      'AI Fundamentals · Foundations for Understanding AI',
      'Microsoft Learn · App Maker Career Path',
    ],
  },
  {
    title: 'Cloud & Systems',
    items: [
      'AWS Academy Graduate · Cloud Architecting',
      'AWS Academy Graduate · Cloud Security Foundations',
      'Red Hat System Administration I (v10)',
      'IBM SkillsBuild · Cloud Computing Fundamentals',
      'IBM SkillsBuild · IT Fundamentals',
    ],
  },
  {
    title: 'Networking & Management',
    items: [
      'Huawei ICT Academy · Computer Networks V1.0',
      'IBM SkillsBuild · Project Management Fundamentals',
      'She Impacts · Cascading Training of Trainers (TOT)',
      'Cisco & Fortinet courses',
    ],
  },
]

export const languages = [
  { name: 'Arabic', level: 'Native', value: 6 },
  { name: 'English', level: 'Fluent', value: 5 },
  { name: 'German', level: 'A2', value: 2 },
]

export const recommendations = [
  {
    name: 'Dr Elisabeth Crossman',
    initials: 'EC',
    title: 'Leading strategic transformation initiatives with a focus on delivery excellence.',
    relation: 'Managed Norhan directly',
    date: 'December 21, 2026',
    text: ['Norhan joined our Legal Transformation team at Vodafone as a Work Experience Associate and made an impact from day one. She embraced the challenges of a fast-paced transformation environment, showed thought leadership beyond her experience by offering new ideas and perspectives, and was a valued asset to the team. I would highly recommend her.'],
  },
  {
    name: 'Matei Stoicescu',
    initials: 'MS',
    title: 'EA leader | EX - Vodafone, Genpact, PRO TV, Telekom',
    relation: 'Worked with Norhan on the same team',
    date: 'December 2, 2026',
    text: [
      'I had the pleasure of working with Norhan during her internship at VOIS and appreciated her curiosity, structured approach and willingness to learn. What particularly stood out to me was her attention to detail, openness to feedback and ability to navigate complex topics and translate research into relevant, actionable insights.',
      'I enjoyed working with Norhan and look forward to seeing how her career develops. Wishing her every success in her next professional chapter!',
    ],
  },
  {
    name: 'Sara Adel',
    initials: 'SA',
    title: 'Low-Code/No-Code Work Experience Intern @ VOIS | Dual degree Software Engineering student @ Ain Shams University and University of East London',
    relation: 'Worked with Norhan on the same team',
    date: 'December 28, 2026',
    text: ['It was a pleasure working with Norhan during our internship at VOIS. She’s a hardworking, supportive, and collaborative teammate who always brings a positive attitude and willingness to learn. I’m glad I had the opportunity to work alongside her and wish her continued success!'],
  },
]

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

// Every skill listed on her CV, grouped by the CV's own areas (66 in total).
// Used for the skills chart.
export const cvSkillAreas = [
  { area: 'Project & productivity', items: ['Advanced Excel', 'Power BI', 'SharePoint', 'Project management', 'Project communications', 'Risk & scope management', 'Scheduling', 'Cost estimation', 'Quality management', 'Stakeholder management', 'Project closure', 'Change management', 'Kickoff meetings', 'Customer support', 'Problem solving', 'Critical thinking', 'Communication', 'Leadership'] },
  { area: 'Cloud & systems', items: ['AWS', 'Cloud computing', 'Cloud security', 'Cloud infrastructure', 'Cloud migration', 'Public & hybrid cloud', 'IaaS', 'PaaS', 'SaaS', 'Linux', 'Red Hat Enterprise Linux', 'Docker', 'Virtualization', 'Remote desktop services'] },
  { area: 'Data & AI', items: ['Prompt engineering', 'AI testing & grounding', 'Data analysis', 'Data cleansing', 'Data visualization', 'Data science', 'Analytics tools', 'Machine learning', 'Deep learning', 'Neural networks', 'Artificial intelligence', 'Generative AI', 'AI ethics', 'Copilot agent development', 'IBM Watson Knowledge Studio'] },
  { area: 'Programming', items: ['C++', 'Java', 'SQL', 'Web development', 'Application development', 'Databases', 'Visual Studio', 'Microsoft App Maker', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Supabase'] },
  { area: 'Networking & IT', items: ['Computer networks', 'Network management', 'Computer hardware', 'Computing services', 'Information technology', 'Security'] },
]
