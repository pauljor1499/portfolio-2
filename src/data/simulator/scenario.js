// The Task Manager scenario. Each step happens at a node (layer) or travels along a connection.
// `names` holds the selected technology names; `title` is the trimmed task title.
const quoted = (value) => JSON.stringify(value)

export const validators = {
  fastapi: 'checks the request against a Pydantic model',
  nestjs: 'runs its validation pipe on the request',
  express: 'checks the request body in the route handler',
  default: 'checks the request body in code',
}

export const queries = {
  postgresql: {
    name: 'SQL query',
    insert: (title) => `INSERT INTO tasks (title, done)\nVALUES (${`'${title.replaceAll("'", "''")}'`}, false)\nRETURNING id, title, done;`,
    stores: 'adds a new row to the tasks table',
  },
  mongodb: {
    name: 'database command',
    insert: (title) => `db.tasks.insertOne({\n  title: ${quoted(title)},\n  done: false\n})`,
    stores: 'saves a new document in the tasks collection',
  },
}

const enter = {
  id: 'enter',
  at: { node: 'frontend' },
  label: 'Enter task',
  text: ({ names, title }) =>
    title ? `You typed ${quoted(title)}. ${names.frontend} picks it up from the form.` : `You pressed Add with an empty box. ${names.frontend} passes it on so you can see the server check it.`,
  snippet: ({ title }) => `title = ${quoted(title)}`,
}

const post = {
  id: 'post',
  at: { edge: 'frontend-backend', direction: 'forward' },
  label: 'HTTP POST',
  text: ({ names }) => `${names.frontend} sends the task to ${names.backend} as an HTTP request, like posting a form to an office.`,
  snippet: ({ title }) => `POST /tasks\n{ "title": ${quoted(title)} }`,
}

export const successSteps = [
  enter,
  post,
  {
    id: 'validate',
    at: { node: 'backend' },
    label: 'Validate',
    text: ({ names, validator }) => `${names.backend} ${validator}: the title is there and not too long.`,
    snippet: () => 'title: required, 1 to 60 characters  ✓',
  },
  {
    id: 'query',
    at: { edge: 'backend-database', direction: 'forward' },
    label: 'Database query',
    text: ({ names, query }) => `${names.backend} asks ${names.database} to save it with a ${query.name}.`,
    snippet: ({ title, query }) => query.insert(title),
  },
  {
    id: 'store',
    at: { node: 'database' },
    label: 'Store',
    text: ({ names, query }) => `${names.database} ${query.stores}. It will still be there tomorrow.`,
    snippet: ({ taskId, title }) => `saved: id ${taskId}, ${quoted(title)}`,
  },
  {
    id: 'result',
    at: { edge: 'backend-database', direction: 'back' },
    label: 'Query result',
    text: ({ names }) => `${names.database} hands the saved task, now with an id, back to ${names.backend}.`,
    snippet: ({ taskId, title }) => `{ id: ${taskId}, title: ${quoted(title)}, done: false }`,
  },
  {
    id: 'response',
    at: { edge: 'frontend-backend', direction: 'back' },
    label: 'JSON response',
    text: ({ names }) => `${names.backend} replies to ${names.frontend}: created.`,
    snippet: ({ taskId, title }) => `201 Created\n{ "id": ${taskId}, "title": ${quoted(title)}, "done": false }`,
  },
  {
    id: 'update',
    at: { node: 'frontend' },
    label: 'Update screen',
    text: ({ names }) => `${names.frontend} adds the task to the list. No page reload needed.`,
    snippet: ({ title }) => `list + ${quoted(title)}`,
  },
]

export const rejectedSteps = [
  enter,
  post,
  {
    id: 'validate',
    at: { node: 'backend' },
    label: 'Validate',
    text: ({ names, validator }) => `${names.backend} ${validator} and refuses it: a task needs a title. The database is never asked.`,
    snippet: () => 'title: required  ✗',
  },
  {
    id: 'response',
    at: { edge: 'frontend-backend', direction: 'back' },
    label: 'Error response',
    text: ({ names }) => `${names.backend} replies with an error that explains what is wrong.`,
    snippet: () => '400 Bad Request\n{ "error": "title is required" }',
  },
  {
    id: 'update',
    at: { node: 'frontend' },
    label: 'Show error',
    text: ({ names }) => `${names.frontend} shows the message. Nothing was saved. Real apps also check in the browser.`,
    snippet: () => 'message: "title is required"',
  },
]
