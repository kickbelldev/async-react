import { useState, useEffect, useCallback } from 'react'
import type { Todo } from '@/types/todo'
import * as todoApi from '@/api/todoApi'
import type { TodoFilter } from '@/api/todoApi'

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState<TodoFilter>('all')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let ignore = false

    async function fetchTodos() {
      const result = await todoApi.getTodos(searchQuery, filter)
      if (!ignore) {
        setTodos(result)
      }
    }

    fetchTodos()

    return () => {
      ignore = true
    }
  }, [searchQuery, filter, refreshKey])

  const refresh = useCallback(() => {
    setRefreshKey((k) => k + 1)
  }, [])

  const handleToggle = async (id: number) => {
    await todoApi.toggleTodo(id)
    refresh()
  }

  const handleAdd = async (text: string) => {
    if (text.trim() === '') return
    await todoApi.addTodo(text)
    refresh()
  }

  const handleDelete = async (id: number) => {
    await todoApi.deleteTodo(id)
    refresh()
  }

  return {
    todos,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    handleToggle,
    handleAdd,
    handleDelete,
  }
}
