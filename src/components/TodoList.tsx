import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SearchInput } from '@/components/SearchInput'
import { AddTodoButton } from '@/components/AddTodoButton'
import { TodoFilterTabs } from '@/components/TodoFilterTabs'
import { TodoItemList } from '@/components/TodoItemList'
import { useTodos } from '@/hooks/useTodos'

function TodoList() {
  const {
    todos,
    activeTodos,
    completedTodos,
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
        <TodoFilterTabs
          allContent={
            <>
              <TodoItemList
                items={todos}
                emptyMessage="항목이 없습니다"
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
              <AddTodoButton onAdd={handleAdd} />
            </>
          }
          activeContent={
            <>
              <TodoItemList
                items={activeTodos}
                emptyMessage="진행중인 항목이 없습니다"
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
              <AddTodoButton onAdd={handleAdd} />
            </>
          }
          completedContent={
            <TodoItemList
              items={completedTodos}
              emptyMessage="완료된 항목이 없습니다"
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          }
        />
      </CardContent>
    </Card>
  )
}

export { TodoList }
