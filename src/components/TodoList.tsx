import { useState, useRef, useEffect } from 'react'
import { Search, Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TodoItem } from '@/components/TodoItem'

interface Todo {
  id: number
  text: string
  completed: boolean
}

const initialTodos: Todo[] = [
  { id: 1, text: 'React 프로젝트 세팅하기', completed: true },
  { id: 2, text: 'shadcn 컴포넌트 설치', completed: true },
  { id: 3, text: '투두리스트 UI 만들기', completed: false },
  { id: 4, text: 'API 연동하기', completed: false },
  { id: 5, text: '테스트 코드 작성', completed: false },
]

function TodoList() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos)
  const [searchQuery, setSearchQuery] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [newTodoText, setNewTodoText] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isAdding])

  const handleToggle = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const handleAdd = () => {
    if (newTodoText.trim() === '') {
      setIsAdding(false)
      return
    }
    const newTodo: Todo = {
      id: Date.now(),
      text: newTodoText.trim(),
      completed: false,
    }
    setTodos((prev) => [...prev, newTodo])
    setNewTodoText('')
    setIsAdding(false)
  }

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAdd()
    } else if (e.key === 'Escape') {
      setNewTodoText('')
      setIsAdding(false)
    }
  }

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const activeTodos = filteredTodos.filter((todo) => !todo.completed)
  const completedTodos = filteredTodos.filter((todo) => todo.completed)

  const renderTodoList = (items: Todo[], emptyMessage: string) => (
    <div className="flex flex-col gap-1">
      {items.length > 0 ? (
        items.map((todo) => (
          <TodoItem
            key={todo.id}
            id={todo.id}
            text={todo.text}
            completed={todo.completed}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))
      ) : (
        <p className="text-muted-foreground text-sm text-center py-4">
          {emptyMessage}
        </p>
      )}
    </div>
  )

  const renderAddButton = () => (
    <div className="mt-2">
      {isAdding ? (
        <Input
          ref={inputRef}
          type="text"
          placeholder="새 할 일 입력..."
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleAdd}
        />
      ) : (
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground"
          onClick={() => setIsAdding(true)}
        >
          <Plus className="size-4 mr-2" />새 할 일 추가
        </Button>
      )}
    </div>
  )

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-xl">Todo List</CardTitle>
        <div className="relative mt-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="검색..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="w-full">
            <TabsTrigger value="all" className="flex-1">
              전체
            </TabsTrigger>
            <TabsTrigger value="active" className="flex-1">
              진행중
            </TabsTrigger>
            <TabsTrigger value="completed" className="flex-1">
              완료
            </TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="mt-4">
            {renderTodoList(filteredTodos, '항목이 없습니다')}
            {renderAddButton()}
          </TabsContent>
          <TabsContent value="active" className="mt-4">
            {renderTodoList(activeTodos, '진행중인 항목이 없습니다')}
            {renderAddButton()}
          </TabsContent>
          <TabsContent value="completed" className="mt-4">
            {renderTodoList(completedTodos, '완료된 항목이 없습니다')}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

export { TodoList }
