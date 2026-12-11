// The technology catalogue. Add an entry here and it appears in the inventory.
// slot decides how many can be picked (see singleSlots); layer decides where it sits on the canvas.

export const categories = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'devops', label: 'DevOps and Testing' },
]

export const layers = [
  { id: 'frontend', label: 'Client / Frontend' },
  { id: 'backend', label: 'API / Backend' },
  { id: 'database', label: 'Database' },
  { id: 'testing', label: 'Testing' },
  { id: 'deployment', label: 'Deployment / Infrastructure' },
]

// Slots that hold one technology at a time, with the reason shown when a pick replaces another.
export const singleSlots = {
  framework: 'one UI framework per application',
  language: 'one backend language per application in this demo',
  backendFramework: 'one backend framework per application',
  database: 'one main database per application in this demo',
}

const icon = (file) => `/img/tech_stacks/${file}`

const tech = (id, name, category, layer, slot, file, details) => ({ id, name, category, layer, slot, icon: icon(file), ...details })

export const technologies = [
  tech('html', 'HTML', 'frontend', 'frontend', 'foundation', 'html.png', {
    summary: 'The language that describes what is on a page.',
    responsibility: 'Structure: headings, forms, buttons and lists.',
    why: 'A browser needs it to know what to show.',
    without: 'There is no page at all.',
    integrates: ['css', 'javascript'],
    alternatives: [],
  }),
  tech('css', 'CSS', 'frontend', 'frontend', 'foundation', 'css.png', {
    summary: 'The language that describes how a page looks.',
    responsibility: 'Colors, spacing, layout and screen sizes.',
    why: 'It makes the app readable and pleasant to use.',
    without: 'The app works but looks like a plain document.',
    integrates: ['html', 'scss', 'tailwind'],
    alternatives: ['scss', 'tailwind'],
  }),
  tech('javascript', 'JavaScript', 'frontend', 'frontend', 'foundation', 'javascript.png', {
    summary: 'The programming language that runs in the browser.',
    responsibility: 'Reacts to clicks and talks to the server.',
    why: 'Without code, a page cannot do anything on its own.',
    without: 'Buttons do not respond and nothing updates live.',
    integrates: ['html', 'react', 'vue', 'node'],
    alternatives: [],
  }),
  tech('scss', 'SCSS', 'frontend', 'frontend', 'styling', 'scss.png', {
    summary: 'CSS with variables and reusable blocks.',
    responsibility: 'Keeps styling organized as the app grows.',
    why: 'It avoids repeating the same style rules.',
    without: 'Plain CSS still works, with more repetition.',
    integrates: ['css', 'angular', 'react'],
    alternatives: ['css', 'tailwind'],
  }),
  tech('react', 'React', 'frontend', 'frontend', 'framework', 'reactjs.png', {
    summary: 'A library for building screens from reusable pieces.',
    responsibility: 'Draws the interface and updates it when data changes.',
    why: 'It keeps complex screens in step with their data.',
    without: 'Every update has to be written by hand.',
    integrates: ['javascript', 'tailwind', 'fastapi', 'express', 'playwright'],
    alternatives: ['angular', 'vue'],
  }),
  tech('angular', 'Angular', 'frontend', 'frontend', 'framework', 'angular.png', {
    summary: 'A full framework for larger web applications.',
    responsibility: 'Screens, navigation, forms and server calls.',
    why: 'It gives teams one agreed way to organize an app.',
    without: 'You choose and connect those tools yourself.',
    integrates: ['scss', 'nestjs', 'playwright'],
    alternatives: ['react', 'vue'],
  }),
  tech('vue', 'Vue.js', 'frontend', 'frontend', 'framework', 'vuejs.png', {
    summary: 'An approachable framework for interactive screens.',
    responsibility: 'Draws the interface and updates it when data changes.',
    why: 'It adds live behaviour with little ceremony.',
    without: 'Every update has to be written by hand.',
    integrates: ['javascript', 'tailwind', 'express', 'fastapi'],
    alternatives: ['react', 'angular'],
  }),
  tech('tailwind', 'Tailwind CSS', 'frontend', 'frontend', 'styling', 'tailwind.png', {
    summary: 'Ready-made small style classes.',
    responsibility: 'Styles screens quickly and consistently.',
    why: 'It speeds up building a consistent design.',
    without: 'You write the CSS rules yourself.',
    integrates: ['css', 'react', 'vue'],
    alternatives: ['css', 'scss'],
  }),

  tech('python', 'Python', 'backend', 'backend', 'language', 'python.png', {
    summary: 'A readable general-purpose programming language.',
    responsibility: 'The language the server logic is written in.',
    why: 'Something on the server has to apply the rules.',
    without: 'There is no program to receive requests.',
    integrates: ['fastapi', 'postgresql', 'mongodb', 'playwright'],
    alternatives: ['node', 'java'],
  }),
  tech('fastapi', 'FastAPI', 'backend', 'backend', 'backendFramework', 'fastapi.svg', {
    summary: 'A Python framework for building APIs.',
    responsibility: 'Receives requests, checks the data and replies.',
    why: 'It handles checking and documentation for you.',
    without: 'You write request handling and validation by hand.',
    integrates: ['python', 'postgresql', 'react', 'docker', 'postman'],
    alternatives: ['express', 'nestjs'],
  }),
  tech('node', 'Node.js', 'backend', 'backend', 'language', 'nodejs.png', {
    summary: 'Runs JavaScript on a server.',
    responsibility: 'The engine the server logic runs on.',
    why: 'It lets one language serve browser and server.',
    without: 'Express and NestJS have nothing to run on.',
    integrates: ['express', 'nestjs', 'mongodb', 'postgresql'],
    alternatives: ['python', 'java'],
  }),
  tech('express', 'Express.js', 'backend', 'backend', 'backendFramework', 'express.svg', {
    summary: 'A small, flexible Node.js web framework.',
    responsibility: 'Routes each request to the code that handles it.',
    why: 'It turns Node.js into an API with little code.',
    without: 'You handle raw web requests yourself.',
    integrates: ['node', 'mongodb', 'react', 'vue', 'postman'],
    alternatives: ['nestjs', 'fastapi'],
  }),
  tech('nestjs', 'NestJS', 'backend', 'backend', 'backendFramework', 'nestjs.png', {
    summary: 'A structured Node.js framework.',
    responsibility: 'Organizes the API into clear modules with validation.',
    why: 'It keeps larger servers maintainable.',
    without: 'You design that structure yourself.',
    integrates: ['node', 'angular', 'postgresql', 'postman'],
    alternatives: ['express', 'fastapi'],
  }),
  tech('java', 'Java', 'backend', 'backend', 'language', 'java.png', {
    summary: 'A mature, strongly typed programming language.',
    responsibility: 'The language the server logic is written in.',
    why: 'It is widely used for large, long-lived systems.',
    without: 'Another language must run the server.',
    integrates: ['postgresql', 'mongodb', 'docker', 'postman'],
    alternatives: ['python', 'node'],
  }),

  tech('postgresql', 'PostgreSQL', 'database', 'database', 'database', 'postgresql.png', {
    summary: 'A database that stores data in related tables.',
    responsibility: 'Keeps records safe and answers SQL queries.',
    why: 'Data must survive after the page is closed.',
    without: 'Every task disappears on refresh or restart.',
    integrates: ['fastapi', 'nestjs', 'express', 'docker'],
    alternatives: ['mongodb'],
  }),
  tech('mongodb', 'MongoDB', 'database', 'database', 'database', 'mongodb.png', {
    summary: 'A database that stores flexible documents.',
    responsibility: 'Keeps records safe and answers queries.',
    why: 'Data must survive after the page is closed.',
    without: 'Every task disappears on refresh or restart.',
    integrates: ['express', 'nestjs', 'fastapi', 'docker'],
    alternatives: ['postgresql'],
  }),

  tech('docker', 'Docker', 'devops', 'deployment', 'devops', 'docker.png', {
    summary: 'Packages an app with everything it needs.',
    responsibility: 'Makes the app run the same on every machine.',
    why: 'It removes "it works on my computer" problems.',
    without: 'Each server must be set up by hand.',
    integrates: ['githubactions', 'fastapi', 'node', 'postgresql'],
    alternatives: [],
  }),
  tech('git', 'Git', 'devops', 'deployment', 'devops', 'git.png', {
    summary: 'Records every change made to the code.',
    responsibility: 'History, teamwork and the ability to undo.',
    why: 'Several changes can be made safely.',
    without: 'Work gets overwritten and cannot be traced.',
    integrates: ['githubactions'],
    alternatives: [],
  }),
  tech('githubactions', 'GitHub Actions', 'devops', 'deployment', 'devops', 'github.png', {
    summary: 'Runs tasks automatically when code changes.',
    responsibility: 'Builds, tests and releases the app.',
    why: 'It catches problems before users do.',
    without: 'Testing and releasing are manual steps.',
    integrates: ['git', 'docker', 'playwright', 'postman'],
    alternatives: [],
  }),
  tech('postman', 'Postman', 'devops', 'testing', 'testing', 'postman.png', {
    summary: 'A tool for sending test requests to an API.',
    responsibility: 'Checks that the server answers correctly.',
    why: 'API mistakes are found without clicking through screens.',
    without: 'API problems surface later, in the interface.',
    integrates: ['fastapi', 'express', 'nestjs', 'githubactions'],
    alternatives: ['playwright'],
  }),
  tech('playwright', 'Playwright', 'devops', 'testing', 'testing', 'playwright.svg', {
    summary: 'Automates a real browser to test an app.',
    responsibility: 'Clicks through the screens like a user.',
    why: 'It proves the whole journey still works.',
    without: 'Someone has to retest by hand after each change.',
    integrates: ['react', 'angular', 'vue', 'githubactions'],
    alternatives: ['postman'],
  }),
]

export const byId = Object.fromEntries(technologies.map((item) => [item.id, item]))

export function groupByCategory(list = technologies) {
  return categories.map((category) => ({ ...category, items: list.filter((item) => item.category === category.id) }))
}
