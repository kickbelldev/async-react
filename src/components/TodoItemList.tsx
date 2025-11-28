import { TodoItem } from '@/components/TodoItem'
import type { Todo } from '@/types/todo'

interface TodoItemListProps {
  items: Todo[]
  emptyMessage: string
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

function TodoItemList({
  items,
  emptyMessage,
  onToggle,
  onDelete,
}: TodoItemListProps) {
  if (items.length === 0) {
    return (
      <p className="text-muted-foreground text-sm text-center py-4">
        {emptyMessage}
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-1">
      {items.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export { TodoItemList }
