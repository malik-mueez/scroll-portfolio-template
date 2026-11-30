/* =========================================================
   ALL SITE CONTENT LIVES HERE — edit this file to make the site yours.
   (Saara content yahan hai — sirf yeh file edit karein.)
   Everything except the name is placeholder content.
   ========================================================= */
export const PROFILE = {
  firstName: 'Malik',
  lastName: 'Mueez',
  fullName: 'Malik Mueez',
  logo: 'mueez', // wordmark text, shown with an accent dot
  role: 'Creative frontend developer',
  current: 'Lead Frontend Developer @ Northwind Studio',
  city: 'Berlin, Germany',
  timezone: 'Europe/Berlin',
  timeLabel: 'Berlin',
  email: 'hello@example.com',
  phone: '+15550100',
  phoneLabel: '+1 555 0100',
  intro: 'building fast, playful interfaces for the web.',
  sub: '7+ years across product, agency and startup teams.',
}

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'GitHub', href: 'https://github.com/malik-mueez/scroll-portfolio-template' },
]

export const SKILLS = [
  'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js',
  'WebGL', 'Three.js', 'Node.js', 'Figma', 'Tailwind', 'UI / UX',
]

export const ABOUT = {
  // [text, highlight?]: highlighted parts use the accent color
  text: [
    ['I design and build interfaces that feel alive — from '],
    ['motion & shaders', true],
    [' to the quiet details that make a product easy to use on every screen.'],
  ],
  stats: [
    { value: 7, suffix: '+', label: 'Years of experience' },
    { value: 60, suffix: '+', label: 'Projects shipped' },
    { value: 4, suffix: '', label: 'Certificates' },
  ],
}

export const EXPERIENCE = [
  { company: 'Northwind Studio', role: 'Lead Frontend Developer', years: '2024 — Now', colors: ['#ffd23f', '#ff5a1f'], current: true },
  { company: 'Lumen Labs', role: 'Senior UI Engineer', years: '2022 — 24', colors: ['#ff5a1f', '#ffc36b'] },
  { company: 'Pixel & Co.', role: 'Frontend Developer', years: '2020 — 22', colors: ['#4b5cff', '#9be7ff'] },
  { company: 'Brightpath', role: 'Web Developer', years: '2019 — 20', colors: ['#00c985', '#d6ff5c'] },
  { company: 'Orbit Agency', role: 'Junior Developer', years: '2018 — 19', colors: ['#ff3da5', '#ffd1e8'] },
]

export const PROJECTS = [
  // href is optional: leave it out and the card isn't a link
  {
    title: 'Aurora Commerce', type: 'E-commerce', year: '2025', url: 'aurora-store.example',
    description: 'A headless storefront with instant search, 3D product previews and a one-page checkout.',
    tags: ['Next.js', 'Shopify', 'Three.js'], colors: ['#ff5a1f', '#ffd23f'], art: 'rings',
    href: 'https://github.com/malik-mueez/scroll-portfolio-template',
  },
  {
    title: 'Pulse Analytics', type: 'SaaS dashboard', year: '2024', url: 'pulse.example',
    description: 'Real-time product analytics with live charts, cohort views and a fully keyboard-driven UI.',
    tags: ['React', 'TypeScript', 'D3'], colors: ['#4b5cff', '#9be7ff'], art: 'waves',
  },
  {
    title: 'Fieldnotes', type: 'Mobile app', year: '2023', url: 'fieldnotes.example',
    description: 'An offline-first journaling app for researchers, with voice notes and map-based entries.',
    tags: ['React Native', 'SQLite', 'Figma'], colors: ['#00c985', '#d6ff5c'], art: 'flow',
  },
  {
    title: 'Mono Type Lab', type: 'Experiment', year: '2023', url: 'typelab.example',
    description: 'A playground for variable fonts and WebGL text effects, driven entirely by the scroll.',
    tags: ['WebGL', 'GLSL', 'Vite'], colors: ['#ff3da5', '#9a7bff'], art: 'dots',
  },
]

export const CERTIFICATES = [
  { title: 'UX Design Fundamentals', issuer: 'Online course', art: 'flow' },
  { title: 'Web Accessibility', issuer: 'Online course', art: 'rings' },
  { title: 'WebGL & Shaders', issuer: 'Online course', art: 'dots' },
  { title: 'Advanced React', issuer: 'Online course', art: 'waves' },
]

export const EDUCATION = 'B.Sc. Computer Science — Example University · 2018'
