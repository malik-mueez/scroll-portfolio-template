/* =========================================================
   ALL SITE CONTENT LIVES HERE — edit this file to make the site yours.
   (Saara content yahan hai — sirf yeh file edit karein.)
   ========================================================= */

export const PROFILE = {
  firstName: 'Mueez',
  lastName: 'Rehman',
  fullName: 'Mueez Ur Rehman',
  logo: 'mueez', // wordmark text, shown with an accent dot
  role: 'Senior UI/UX developer',
  current: 'Senior UI/UX Developer @ Oxiliry Limited',
  city: 'Lahore, Pakistan',
  timezone: 'Asia/Karachi',
  timeLabel: 'Lahore',
  email: 'mueezur.rehmankhan123@hotmail.com',
  phone: '+923030193997',
  phoneLabel: '+92 303 0193997',
  intro: 'turning designs into responsive, accessible interfaces for web and mobile.',
  sub: '8+ years across web, e-commerce and mobile.',
}

export const SOCIALS = [
  // TODO: add your real profile links
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'GitHub', href: 'https://github.com/' },
]

export const SKILLS = [
  'HTML5', 'CSS3', 'JavaScript', 'Angular', 'React Native', 'Shopify',
  'WordPress', 'Figma', 'Adobe XD', 'HubSpot', 'Bootstrap', 'UI / UX',
]

export const ABOUT = {
  // [text, highlight?]: highlighted parts use the accent color
  text: [
    ['I sit between design and code — shaping layouts in '],
    ['Figma & Adobe XD', true],
    [', then building them into fast, accessible interfaces that work on every screen.'],
  ],
  stats: [
    { value: 8, suffix: '+', label: 'Years of experience' },
    { value: 45, suffix: '+', label: 'Mockups built into code' },
    { value: 4, suffix: '', label: 'Google & Microsoft certificates' },
  ],
}

export const EXPERIENCE = [
  { company: 'Oxiliry Limited', role: 'Senior UI/UX Developer', years: '2025 — Now', colors: ['#ffd23f', '#ff5a1f'], current: true },
  { company: 'Systems Limited', role: 'UI Consultant', years: '2021 — 25', colors: ['#ff5a1f', '#ffc36b'] },
  { company: 'PureLogics', role: 'Frontend Developer', years: '2020 — 21', colors: ['#4b5cff', '#9be7ff'] },
  { company: 'Douxl Technologies', role: 'Software Developer', years: '2020', colors: ['#00c985', '#d6ff5c'] },
  { company: 'W Group', role: 'Software Engineer', years: '2019 — 20', colors: ['#ff3da5', '#ffd1e8'] },
  { company: 'COMSATS Software House', role: 'Junior Software Engineer', years: '2018 — 19', colors: ['#9a7bff', '#2a1bff'] },
]

export const PROJECTS = [
  // TODO: replace these examples with your own projects.
  // href is optional: leave it out and the card isn't a link.
  // art picks the cover pattern: 'flow' | 'rings' | 'dots' | 'waves'
  {
    title: 'Storefront Redesign', type: 'E-commerce', year: '2025', url: 'your-store.com',
    description: 'A short line about what you built, the problem it solved and the result.',
    tags: ['Shopify', 'Liquid', 'Figma'], colors: ['#ff5a1f', '#ffd23f'], art: 'rings',
    href: 'https://example.com',
  },
  {
    title: 'Admin Dashboard', type: 'Web app', year: '2024', url: 'dashboard.app',
    description: 'A short line about what you built, the problem it solved and the result.',
    tags: ['Angular', 'TypeScript', 'Bootstrap'], colors: ['#4b5cff', '#9be7ff'], art: 'waves',
  },
  {
    title: 'Mobile App', type: 'Mobile', year: '2023', url: 'mobile.app',
    description: 'A short line about what you built, the problem it solved and the result.',
    tags: ['React Native', 'Figma'], colors: ['#00c985', '#d6ff5c'], art: 'flow',
  },
]

export const CERTIFICATES = [
  { title: 'Google UX Design', issuer: 'Google', art: 'flow' },
  { title: 'Google Project Management', issuer: 'Google', art: 'rings' },
  { title: 'Google Analytics', issuer: 'Google', art: 'dots' },
  { title: 'MTA — ASP.NET', issuer: 'Microsoft', art: 'waves' },
]

export const EDUCATION = 'Computer Science — COMSATS Institute of Information Technology, Lahore · 2018'
