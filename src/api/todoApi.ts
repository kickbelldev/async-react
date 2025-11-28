import type { Todo, TodoFilter } from '@/types/todo'

let todos: Todo[] = [
  { id: 1, text: 'React 프로젝트 세팅하기', completed: true },
  { id: 2, text: 'shadcn 컴포넌트 설치', completed: true },
  { id: 3, text: '투두리스트 UI 만들기', completed: false },
  { id: 4, text: 'API 연동하기', completed: false },
  { id: 5, text: '테스트 코드 작성', completed: false },
]

export type ApiName = 'getTodos' | 'addTodo' | 'deleteTodo' | 'toggleTodo'

export interface ApiDelays {
  getTodos: number
  addTodo: number
  deleteTodo: number
  toggleTodo: number
}

let delays: ApiDelays = {
  getTodos: 1000,
  addTodo: 1000,
  deleteTodo: 1000,
  toggleTodo: 1000,
}

export function setDelays(newDelays: Partial<ApiDelays>) {
  delays = { ...delays, ...newDelays }
}

export function getDelays(): ApiDelays {
  return { ...delays }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getTodos(
  query?: string,
  filter?: TodoFilter
): Promise<Todo[]> {
  await delay(delays.getTodos)

  let result = [...todos]

  if (query) {
    result = result.filter((todo) =>
      todo.text.toLowerCase().includes(query.toLowerCase())
    )
  }

  if (filter === 'active') {
    result = result.filter((todo) => !todo.completed)
  } else if (filter === 'completed') {
    result = result.filter((todo) => todo.completed)
  }

  return result
}

export async function addTodo(text: string): Promise<Todo> {
  await delay(delays.addTodo)

  const newTodo: Todo = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
  }
  todos = [...todos, newTodo]
  return newTodo
}

export async function deleteTodo(id: number): Promise<void> {
  await delay(delays.deleteTodo)
  todos = todos.filter((todo) => todo.id !== id)
}

export async function toggleTodo(id: number): Promise<Todo | null> {
  await delay(delays.toggleTodo)

  const todo = todos.find((t) => t.id === id)
  if (!todo) return null

  todo.completed = !todo.completed
  return { ...todo }
}
