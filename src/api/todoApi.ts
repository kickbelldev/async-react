import type { Todo } from '@/types/todo'

export type TodoFilter = 'all' | 'active' | 'completed'

let todos: Todo[] = [
  { id: 1, text: 'React 프로젝트 세팅하기', completed: true },
  { id: 2, text: 'shadcn 컴포넌트 설치', completed: true },
  { id: 3, text: '투두리스트 UI 만들기', completed: false },
  { id: 4, text: 'API 연동하기', completed: false },
  { id: 5, text: '테스트 코드 작성', completed: false },
]

export async function getTodos(
  query?: string,
  filter?: TodoFilter
): Promise<Todo[]> {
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
  const newTodo: Todo = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
  }
  todos = [...todos, newTodo]
  return newTodo
}

export async function deleteTodo(id: number): Promise<void> {
  todos = todos.filter((todo) => todo.id !== id)
}

export async function toggleTodo(id: number): Promise<Todo | null> {
  const todo = todos.find((t) => t.id === id)
  if (!todo) return null

  todo.completed = !todo.completed
  return { ...todo }
}
