// A challenge is met when `test` passes and the architecture has no errors.
export const fullStackChallenge = {
  id: 'full-stack',
  title: 'Build a Full-Stack Application',
  goal: 'Start from an empty canvas and connect a frontend, a backend and a database.',
  test: (has, any) => any('language') && any('database') && (any('framework') || (has('html') && has('javascript'))),
}

export const randomChallenges = [
  {
    id: 'js-document',
    title: 'JavaScript all the way',
    goal: 'A UI framework, a Node.js framework and a document database.',
    test: (has, any) => any('framework') && has('node') && any('backendFramework') && has('mongodb'),
  },
  {
    id: 'python-sql',
    title: 'Python and SQL',
    goal: 'A Python API that stores data in a SQL database.',
    test: (has) => has('fastapi') && has('python') && has('postgresql'),
  },
  {
    id: 'no-framework',
    title: 'Back to basics',
    goal: 'A working app with no UI framework.',
    test: (has, any) => !any('framework') && has('html') && has('javascript'),
  },
  {
    id: 'well-tested',
    title: 'Trust but verify',
    goal: 'A working app that tests both its screens and its API.',
    test: (has) => has('postman') && has('playwright'),
  },
  {
    id: 'ship-it',
    title: 'Ship it automatically',
    goal: 'A working app that is versioned, packaged and released automatically.',
    test: (has) => has('git') && has('githubactions') && has('docker'),
  },
]

export const badges = [
  { id: 'first-request', name: 'First request', how: 'Complete a successful run', test: (facts) => facts.ran },
  { id: 'gatekeeper', name: 'Gatekeeper', how: 'See the backend reject an empty task', test: (facts) => facts.rejected },
  { id: 'architect', name: 'Architect', how: 'Finish the full-stack challenge', test: (facts) => facts.completed.includes('full-stack') },
  { id: 'challenger', name: 'Challenger', how: 'Finish a random challenge', test: (facts) => facts.completed.some((id) => id !== 'full-stack') },
  { id: 'quality', name: 'Quality first', how: 'Run with both testing tools', test: (facts) => facts.tested },
  { id: 'shipper', name: 'Shipper', how: 'Run with Git, GitHub Actions and Docker', test: (facts) => facts.shipped },
  { id: 'curious', name: 'Curious mind', how: 'Read about three components', test: (facts) => facts.opened.length >= 3 },
]
