import { useState, useEffect, useCallback } from 'react'
import type { Todo, TodoFilter } from '@/types/todo'
import * as todoApi from '@/api/todoApi'
import type { ApiName } from '@/api/todoApi'

export interface ApiCall {
  id: string
  startTime: number
  duration: number
  params: string
}

export type LoadingState = Record<ApiName, ApiCall[]>

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState<TodoFilter>('all')
  const [refreshKey, setRefreshKey] = useState(0)
  const [loading, setLoading] = useState<LoadingState>({
    getTodos: [],
    addTodo: [],
    deleteTodo: [],
    toggleTodo: [],
  })

  const startApiCall = (
    name: ApiName,
    duration: number,
    params: string
  ): string => {
    const id = `${name}-${Date.now()}-${Math.random()}`
    setLoading((prev) => ({
      ...prev,
      [name]: [...prev[name], { id, startTime: Date.now(), duration, params }],
    }))
    return id
  }

  const endApiCall = (name: ApiName, callId: string) => {
    setLoading((prev) => ({
      ...prev,
      [name]: prev[name].filter((call) => call.id !== callId),
    }))
  }

  useEffect(() => {
    let ignore = false

    async function fetchTodos() {
      const duration = todoApi.getDelays().getTodos
      const params = [
        searchQuery && `query="${searchQuery}"`,
        `filter=${filter}`,
      ]
        .filter(Boolean)
        .join(', ')
      const callId = startApiCall('getTodos', duration, params)
      const result = await todoApi.getTodos(searchQuery, filter)
      endApiCall('getTodos', callId)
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
    const duration = todoApi.getDelays().toggleTodo
    const callId = startApiCall('toggleTodo', duration, `id=${id}`)
    await todoApi.toggleTodo(id)
    endApiCall('toggleTodo', callId)
    refresh()
  }

  const handleAdd = async (text: string) => {
    if (text.trim() === '') return
    const duration = todoApi.getDelays().addTodo
    const callId = startApiCall('addTodo', duration, `text="${text}"`)
    await todoApi.addTodo(text)
    endApiCall('addTodo', callId)
    refresh()
  }

  const handleDelete = async (id: number) => {
    const duration = todoApi.getDelays().deleteTodo
    const callId = startApiCall('deleteTodo', duration, `id=${id}`)
    await todoApi.deleteTodo(id)
    endApiCall('deleteTodo', callId)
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
    loading,
  }
}
