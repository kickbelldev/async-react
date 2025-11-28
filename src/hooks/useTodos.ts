import { useState } from 'react'
import type { Todo } from '@/types/todo'

const initialTodos: Todo[] = [
  { id: 1, text: 'React 프로젝트 세팅하기', completed: true },
  { id: 2, text: 'shadcn 컴포넌트 설치', completed: true },
  { id: 3, text: '투두리스트 UI 만들기', completed: false },
  { id: 4, text: 'API 연동하기', completed: false },
  { id: 5, text: '테스트 코드 작성', completed: false },
]

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos)
  const [searchQuery, setSearchQuery] = useState('')

  const handleToggle = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const handleAdd = (text: string) => {
    if (text.trim() === '') return
    const newTodo: Todo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
    }
    setTodos((prev) => [...prev, newTodo])
  }

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const activeTodos = filteredTodos.filter((todo) => !todo.completed)
  const completedTodos = filteredTodos.filter((todo) => todo.completed)

  return {
    todos: filteredTodos,
    activeTodos,
    completedTodos,
    searchQuery,
    setSearchQuery,
    handleToggle,
    handleAdd,
    handleDelete,
  }
}
