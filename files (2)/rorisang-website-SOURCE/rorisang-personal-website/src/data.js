// Edit this file to update site content. Only verified facts are used.
export const profile = {
  name: 'Rorisang Thakholi',
  role: 'Software Engineer | Technology Innovator',
  email: 'rorisangthakholi@gmail.com',
  github: 'https://github.com/zenith367',
  linkedin: 'https://www.linkedin.com/search/results/people/?keywords=Rorisang%20Thakholi',
  phones: ['57556810', '63470092'],
  location: 'Lesotho',
  homePhoto: './assets/images/home-profile.jpg',
  aboutPhoto: './assets/images/about-profile.jpg',
}

// kind: 'solo' (Individual Project) | 'team' (Collaborative Project) | 'concept' (Prototype).
// role: optional extra note shown under the description.
export const projects = [
  {
    name: 'Eagle’s Wings',
    category: 'Church website',
    url: 'https://eagles-wings-sigma.vercel.app/',
    kind: 'solo',
    desc: 'An individual church website created to share and deliver God’s Word across the world through a digital platform. It extends the church’s reach, makes its message accessible online and gives people a digital space for Christian teachings and information.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    role: '',
  },
  {
    name: 'Portal',
    category: 'University operations portal',
    url: 'https://frontend-dsum.onrender.com/',
    kind: 'solo',
    desc: 'An individual university-focused platform designed to bring essential university operations and services online. It aims to improve access to university information and to support digital interaction between students and the institution, covering academic information, student services, announcements and communication, and administrative processes.',
    tech: ['React'],
    role: '',
  },
  {
    name: 'Career Guidance',
    category: 'Career guidance platform',
    url: 'https://ted-go4b.onrender.com/',
    kind: 'team',
    desc: 'A digital platform that connects high school students with universities and university graduates with employment. For high school students, it helps them explore institutions, understand admission requirements and make informed decisions about further education. For university graduates, it aims to connect them with suitable job opportunities, bridging the gap between higher education and the job market.',
    tech: [],
    role: 'Also listed on the Code Warriors team site.',
  },
  {
    name: 'Kay Naturals',
    category: 'Business website mockup',
    url: 'https://kay-naturals-mock-up.onrender.com/',
    kind: 'concept',
    desc: 'A concept website for a Lesotho natural skincare brand: product range, brand story, customer stories, skincare tips and a contact form. Built as an educational prototype.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    role: 'Student prototype.',
  },
  {
    name: 'Code Warriors',
    category: 'Collaborative team website',
    url: 'https://code-warriors-website.onrender.com',
    kind: 'team',
    desc: 'The home of a five-person LUCT software engineering team. It introduces the team, links their projects, skills and a collaboration timeline.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    role: 'Team project. Rorisang is listed as Project Manager.',
  },
  {
    name: 'Lesotho Hub',
    category: 'Agriculture platform',
    url: 'https://lesotho-hub-rd97.vercel.app/',
    kind: 'solo',
    desc: 'A non-profit style platform that helps Lesotho farmers advertise produce, with farmer categories for crop, livestock, poultry, organic and grain farmers, plus tips and contact pages.',
    tech: ['HTML', 'CSS'],
    role: '',
  },
]
const kindLabel = { solo: 'Individual Project', team: 'Collaborative Project', concept: 'Prototype' }
export const labelFor = (k) => kindLabel[k]

export const capabilities = [
  { group: 'Interfaces', items: ['HTML', 'CSS', 'JavaScript', 'React'], note: 'Used across the six projects shown here.' },
  { group: 'Delivery', items: ['Git and GitHub', 'Vercel', 'Render'], note: 'Projects are live on Vercel and Render.' },
  { group: 'Teamwork', items: ['Project management', 'Collaboration', 'Planning'], note: 'Project Manager on the Code Warriors team.' },
  { group: 'Studying', items: ['Software engineering', 'Multimedia'], note: 'BSc Software Engineering with Multimedia, LUCT.' },
]
