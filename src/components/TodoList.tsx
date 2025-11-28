import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SearchInput } from '@/components/SearchInput'
import { AddTodoButton } from '@/components/AddTodoButton'
import { TodoFilterTabs } from '@/components/TodoFilterTabs'
import { TodoItemList } from '@/components/TodoItemList'
import { useTodos } from '@/hooks/useTodos'
import type { TodoFilter } from '@/types/todo'

const emptyMessages: Record<TodoFilter, string> = {
  all: '항목이 없습니다',
  active: '진행중인 항목이 없습니다',
  completed: '완료된 항목이 없습니다',
}

function TodoList() {
  const {
    todos,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    handleToggle,
    handleAdd,
    handleDelete,
  } = useTodos()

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
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
          {filter !== 'completed' && <AddTodoButton onAdd={handleAdd} />}
        </TodoFilterTabs>
      </CardContent>
    </Card>
  )
}

export { TodoList }
