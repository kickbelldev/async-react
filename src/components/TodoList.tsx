import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SearchInput } from '@/components/SearchInput'
import { AddTodoButton } from '@/components/AddTodoButton'
import { TodoFilterTabs } from '@/components/TodoFilterTabs'
import { TodoItemList } from '@/components/TodoItemList'
import type { Todo, TodoFilter } from '@/types/todo'

const emptyMessages: Record<TodoFilter, string> = {
  all: '항목이 없습니다',
  active: '진행중인 항목이 없습니다',
  completed: '완료된 항목이 없습니다',
}

interface TodoListProps {
  todos: Todo[]
  filter: TodoFilter
  setFilter: (filter: TodoFilter) => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  onToggle: (id: number) => void
  onAdd: (text: string) => void
  onDelete: (id: number) => void
}

function TodoList({
  todos,
  filter,
  setFilter,
  searchQuery,
  setSearchQuery,
  onToggle,
  onAdd,
  onDelete,
}: TodoListProps) {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-xl">Todo List</CardTitle>
        <div className="mt-2">
          <SearchInput value={searchQuery} onChange={setSearchQuery} />
        </div>
      </CardHeader>
      <CardContent>
        <TodoFilterTabs value={filter} onValueChange={setFilter}>
          <TodoItemList
            items={todos}
            emptyMessage={emptyMessages[filter]}
            onToggle={onToggle}
            onDelete={onDelete}
          />
          {filter !== 'completed' && <AddTodoButton onAdd={onAdd} />}
        </TodoFilterTabs>
      </CardContent>
    </Card>
  )
}

export { TodoList }
