# 8. Content and assets

All text and links come from `src/data/portfolioData.js`. This includes personal contact details, so remove them before sharing this file as a template.

## Files to copy into `public/`

- `public/favicon.jpg`
- `public/files/Paul_Jor_Resume.pdf`
- `public/img/portfolio/cloudspry/cloudspry.png`
- `public/img/portfolio/ecommerce-ar/1.JPG`
- `public/img/portfolio/ecommerce/1.png`
- `public/img/portfolio/employee-management/1.png`
- `public/img/portfolio/eruditiontx/eruditiontx.png`
- `public/img/portfolio/mathmatters/landing-page.PNG`
- `public/img/portfolio/phonebook/1.jpg`
- `public/img/portfolio/ui-ux/coffee.png`
- `public/img/portfolio/wordpress/fitness/wordpress3.png`
- `public/img/portfolio/wordpress/nikke/wordpress2.png`
- `public/img/profile.jpg`
- `public/img/tech_stacks/adobe.png`
- `public/img/tech_stacks/adobeCC.png`
- `public/img/tech_stacks/angular.png`
- `public/img/tech_stacks/atlassian.png`
- `public/img/tech_stacks/bitbucket.svg`
- `public/img/tech_stacks/bootstrap.png`
- `public/img/tech_stacks/css.png`
- `public/img/tech_stacks/docker.png`
- `public/img/tech_stacks/express.svg`
- `public/img/tech_stacks/figma.png`
- `public/img/tech_stacks/flutter.png`
- `public/img/tech_stacks/git.png`
- `public/img/tech_stacks/github.png`
- `public/img/tech_stacks/gitlab.png`
- `public/img/tech_stacks/html.png`
- `public/img/tech_stacks/java.png`
- `public/img/tech_stacks/javascript.png`
- `public/img/tech_stacks/mongodb.png`
- `public/img/tech_stacks/mongodb.svg`
- `public/img/tech_stacks/msOffice.png`
- `public/img/tech_stacks/mySQL.png`
- `public/img/tech_stacks/nestjs.png`
- `public/img/tech_stacks/nodejs.png`
- `public/img/tech_stacks/postgresql.png`
- `public/img/tech_stacks/postman.png`
- `public/img/tech_stacks/python.png`
- `public/img/tech_stacks/reactjs.png`
- `public/img/tech_stacks/scss.png`
- `public/img/tech_stacks/slack.png`
- `public/img/tech_stacks/studio3t.svg`
- `public/img/tech_stacks/swagger.png`
- `public/img/tech_stacks/tailwind.png`
- `public/img/tech_stacks/vuejs.png`
- `public/logo.svg`

`favicon.jpg` is no longer used; the tab icon is `logo.svg`.

## Source (use exactly as written)

### `src/data/portfolioData.js`

````js
export const profile = {
  name: 'Paul Jor',
  title: "I'm a passionate Full-stack Developer from the Philippines.",
  role: 'Full-Stack Software Developer',
  tagline: 'React | FastAPI | Docker | CI/CD',
  photo: '/img/profile.jpg',
  phone: '+63 919 786 5867',
  city: 'Davao City, Philippines',
  openFor: 'Remote / On-site / Hybrid',
  degree: 'Bachelor of Science in Information Technology',
  email: 'jorpaulvincent@gmail.com',
  github: 'https://github.com/pauljor',
  summary:
    'Full-Stack Software Developer with 4+ years of professional experience building, testing, and maintaining production web and mobile applications for international clients. Experienced in Python, JavaScript/TypeScript, React, FastAPI, Node.js, REST API integrations, SQL/NoSQL databases, automated testing, and application deployment. Proficient in AI-assisted software development using Claude Code, Cursor, and GitHub Copilot, combining strong software engineering fundamentals with modern AI-powered, spec-driven development practices.',
  resumeFile: '/files/Paul_Jor_Resume.pdf',
}

export const techStacks = [
  { name: 'Git', icon: '/img/tech_stacks/git.png' },
  { name: 'HTML', icon: '/img/tech_stacks/html.png' },
  { name: 'SCSS', icon: '/img/tech_stacks/scss.png' },
  { name: 'JavaScript', icon: '/img/tech_stacks/javascript.png' },
  { name: 'React', icon: '/img/tech_stacks/reactjs.png' },
  { name: 'Python', icon: '/img/tech_stacks/python.png' },
  { name: 'Node', icon: '/img/tech_stacks/nodejs.png' },
  { name: 'Express', icon: '/img/tech_stacks/express.svg' },
  { name: 'NestJS', icon: '/img/tech_stacks/nestjs.png' },
  { name: 'Java', icon: '/img/tech_stacks/java.png' },
  { name: 'Docker', icon: '/img/tech_stacks/docker.png' },
  { name: 'Tailwind CSS', icon: '/img/tech_stacks/tailwind.png' },
  { name: 'Bootstrap', icon: '/img/tech_stacks/bootstrap.png' },
  { name: 'Figma', icon: '/img/tech_stacks/figma.png' },
  { name: 'MongoDB', icon: '/img/tech_stacks/mongodb.png' },
  { name: 'MySQL', icon: '/img/tech_stacks/mySQL.png' },
  { name: 'PostgreSQL', icon: '/img/tech_stacks/postgresql.png' },
  { name: 'Studio3T', icon: '/img/tech_stacks/studio3t.svg' },
  { name: 'Postman', icon: '/img/tech_stacks/postman.png' },
  { name: 'Swagger', icon: '/img/tech_stacks/swagger.png' },
  { name: 'Angular', icon: '/img/tech_stacks/angular.png' },
  { name: 'VueJS', icon: '/img/tech_stacks/vuejs.png' },
  { name: 'GitHub', icon: '/img/tech_stacks/github.png' },
  { name: 'Gitlab', icon: '/img/tech_stacks/gitlab.png' },
  { name: 'Bitbucket', icon: '/img/tech_stacks/bitbucket.svg' },
  { name: 'Atlassian Jira', icon: '/img/tech_stacks/atlassian.png' },
  { name: 'Slack', icon: '/img/tech_stacks/slack.png' },
  { name: 'Flutter', icon: '/img/tech_stacks/flutter.png' },
  { name: 'Microsoft Office', icon: '/img/tech_stacks/msOffice.png' },
  { name: 'Adobe CC', icon: '/img/tech_stacks/adobeCC.png' },
]

export const education = [
  {
    title: 'Bachelor of Science in Information Technology',
    period: '2018 - 2022',
    place: 'Cor Jesu College Incorporated | Digos City, Philippines',
    description:
      'Graduated June 2022. My studies centered on algorithms, web design, database management, coding and programming software used to create websites.',
  },
  {
    title: 'Annual Awardee (Gold)',
    period: '2022',
    place: 'Cor Jesu College Incorporated | Digos City, Philippines',
    description: 'Awarded a gold medal in 2022 as one of the best performing college students.',
  },
]

export const certificates = [
  {
    title: 'Junior Software Developer',
    period: 'May 17, 2022',
    place: 'Ebbing Forward, LLC | Chicago, Illinois, United States',
    description:
      'Certificate of completion as Junior Software Developer (Remote Internship) from Ebbing Forward LLC in Chicago, Illinois, USA.',
  },
]

export const experience = [
  {
    title: 'Full-Stack Developer',
    period: 'November 2025 - Present',
    place: 'Mykmo Technology, LLC | Texas, USA',
    bullets: [
      'Developed end-to-end web application features using React.js, TypeScript, Python, and FastAPI, translating business requirements into functional software solutions.',
      'Designed and integrated RESTful APIs, implementing backend business logic and reliable frontend-to-backend communication.',
      'Leveraged Claude Code, Cursor, and GitHub Copilot to accelerate implementation, troubleshoot issues, review generated code, and improve development efficiency.',
      'Implemented automated UI and API testing using Playwright and Postman to validate application functionality and identify defects.',
      'Containerized applications using Docker and maintained CI/CD pipelines through GitHub Actions.',
      'Managed application deployments and infrastructure across DigitalOcean and IONOS VPS environments.',
      'Collaborated with product owners and developers to clarify requirements, resolve technical dependencies, and deliver maintainable solutions.',
    ],
  },
  {
    title: 'Full-Stack Developer',
    period: 'August 2024 - August 2025',
    place: 'EruditionTX, LLC | Dallas, Texas, USA',
    bullets: [
      'Developed and enhanced education technology platforms by translating product requirements and technical specifications into functional application features.',
      'Designed and implemented responsive frontend interfaces using React.js, building reusable components and maintaining consistent user experiences.',
      'Developed and maintained backend services and RESTful APIs using Python and FastAPI to support application workflows and business logic.',
      'Integrated frontend components with backend APIs, ensuring reliable data exchange, authentication, and application functionality.',
      'Performed API testing using Postman and automated UI testing using Python Playwright to validate functionality and identify defects.',
      'Investigated and resolved frontend and backend issues through systematic debugging, API inspection, and automated testing.',
      'Supported deployment and infrastructure maintenance across DigitalOcean and IONOS VPS; used Docker and GitHub Actions for consistent environments and automated build, test, and deployment.',
      'Collaborated with product owners, backend developers, and QA engineers to clarify requirements and deliver application improvements.',
      'Prepared technical documentation, implementation notes, and testing reports to support maintainability and knowledge transfer.',
    ],
  },
  {
    title: 'Software Developer',
    period: 'February 2024 - August 2024',
    place: 'Strongwill I.T. Solutions | Davao City, Philippines',
    bullets: [
      'Analyzed business requirements and technical specifications to develop solutions and improve existing application functionality.',
      'Developed responsive frontend applications using Angular and TypeScript, implementing reusable components and maintainable UI structures.',
      'Designed, developed, and maintained backend services and RESTful APIs using NestJS and Node.js.',
      'Integrated third-party libraries and external services to extend application functionality and streamline development workflows.',
      'Managed database operations, performed data validation, and optimized SQL queries to improve data integrity and application performance.',
      'Debugged and resolved frontend, backend, and database-related issues to maintain application reliability.',
      'Participated in code reviews and Agile practices with cross-functional teams to maintain coding standards and deliver project requirements.',
      'Provided post-deployment support, investigated production issues, and created technical documentation to support troubleshooting and knowledge transfer.',
    ],
  },
  {
    title: 'Front-End Developer',
    period: 'December 2021 - December 2023',
    place: 'Ebbing Forward LLC | Chicago, Illinois, USA',
    bullets: [
      'Collaborated with international product owners and UI/UX designers to gather requirements, define workflows, and translate business concepts into interactive Figma prototypes.',
      'Developed production-ready web applications using React.js and Vue.js, translating approved designs into responsive and functional interfaces.',
      'Built reusable frontend components and managed application state using Redux and Redux Toolkit.',
      'Implemented responsive layouts and reusable styling systems using SCSS, Material UI (MUI), and Bootstrap.',
      'Integrated RESTful APIs and third-party libraries to connect frontend applications with backend services.',
      'Wrote and executed PostgreSQL queries for database validation, troubleshooting, and data verification.',
      'Conducted frontend and API testing using Cypress, Playwright, Selenium, and Postman to identify defects and validate application behavior.',
      'Participated in requirements gathering, user story preparation, test planning, and functional and regression testing.',
      'Collaborated with DevOps engineers to troubleshoot CI/CD pipeline failures and frontend testing issues.',
      'Created supporting UI assets and design materials using Adobe Photoshop, Illustrator, and Adobe XD.',
    ],
  },
  {
    title: 'Mobile App Developer',
    period: 'July - October 2021',
    place: 'Digos City Information Technology Office | Digos City, Philippines',
    bullets: [
      'Participated in the complete mobile application development lifecycle, from requirements gathering and UI/UX design to development, testing, deployment, and maintenance.',
      'Designed application workflows, wireframes, and interactive prototypes using Figma.',
      'Translated UI/UX mockups into functional cross-platform mobile applications using Flutter and Dart.',
      'Integrated RESTful APIs to establish communication between mobile applications and backend services.',
      'Conducted research on emerging mobile technologies, development frameworks, and industry standards.',
      'Performed unit and UI testing to identify defects, troubleshoot issues, and improve application reliability.',
    ],
  },
  {
    title: 'Office Associate',
    period: 'March - May 2018 (Summer Job for students)',
    place: 'Office of the Provincial Agriculturist | Digos City, Philippines',
    bullets: [
      'Provided administrative and clerical support, including answering phone calls, scheduling appointments, managing calendars, and handling office correspondence.',
      'Assisted clients with inquiries, provided relevant information, and directed them to appropriate personnel or departments.',
      'Organized and maintained physical and digital records to ensure accurate and accessible documentation.',
      'Provided basic technical assistance and troubleshooting for office equipment, computers, printers, and scanners.',
    ],
  },
]

export const filters = [
  { value: 'all', label: 'All' },
  { value: 'web-dev', label: 'Web Dev' },
  { value: 'ui-ux', label: 'UI/UX' },
  { value: 'mobile-dev', label: 'Mobile Dev' },
  { value: 'wordpress', label: 'Wordpress' },
]

export const projects = [
  { title: 'CloudSpry', tag: 'React + TypeScript + Django REST + AWS + Auth0', category: 'web-dev', img: '/img/portfolio/cloudspry/cloudspry.png' },
  { title: 'EruditionTX', tag: 'React + FastAPI + PostgreSQL + Docker + Playwright', category: 'web-dev', img: '/img/portfolio/eruditiontx/eruditiontx.png' },
  { title: 'MathMatters', tag: 'React + TypeScript + FastAPI + PostgreSQL', category: 'web-dev', img: '/img/portfolio/mathmatters/landing-page.PNG' },
  { title: 'Nikke Ecommerce Site', tag: 'VueJS + Vuex + SCSS', category: 'web-dev', img: '/img/portfolio/ecommerce/1.png' },
  { title: 'Employee Management System', tag: 'Angular + SCSS', category: 'web-dev', img: '/img/portfolio/employee-management/1.png' },
  { title: 'Ecommerce Site', tag: 'Wordpress + WooCommerce', category: 'wordpress', img: '/img/portfolio/wordpress/nikke/wordpress2.png' },
  { title: 'Fitness Site', tag: 'Wordpress + WooCommerce', category: 'wordpress', img: '/img/portfolio/wordpress/fitness/wordpress3.png' },
  { title: 'Dark Coffee', tag: 'Figma', category: 'ui-ux', img: '/img/portfolio/ui-ux/coffee.png' },
  { title: 'Android Ecommerce AR App', tag: 'Java + Kotlin + Augmented Reality', category: 'mobile-dev', img: '/img/portfolio/ecommerce-ar/1.JPG' },
  { title: 'Phonebook', tag: 'Flutter', category: 'mobile-dev', img: '/img/portfolio/phonebook/1.jpg' },
]

export const contact = [
  { icon: 'map', title: 'My Address', value: 'Davao City, Philippines' },
  { icon: 'mail', title: 'Email Me', value: 'jorpaulvincent@gmail.com' },
  { icon: 'phone', title: 'Call Me', value: '+63 919 786 5867' },
  { icon: 'github', title: 'GitHub', value: 'github.com/pauljor', href: 'https://github.com/pauljor' },
]

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#resume', label: 'Experience' },
  { href: '#portfolio', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]
````

### `public/logo.svg`

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="2" y="2" width="60" height="60" rx="14" fill="#000" stroke="#0af7eb" stroke-width="3"/>
  <g fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 46V18h9a8 8 0 0 1 0 16h-9" stroke="#fff"/>
    <path d="M39 18h9v21a7.5 7.5 0 0 1-15 0" stroke="#0af7eb"/>
  </g>
</svg>
````
