import { X } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'

interface TodoItemProps {
  id: number
  text: string
  completed: boolean
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

function TodoItem({ id, text, completed, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="group flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-muted/50 transition-colors">
      <label className="flex items-center gap-3 flex-1 cursor-pointer">
        <Checkbox checked={completed} onCheckedChange={() => onToggle(id)} />
        <span className={completed ? 'text-muted-foreground line-through' : ''}>
          {text}
        </span>
      </label>
      <Button
        variant="ghost"
        size="icon"
        className="size-7 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={() => onDelete(id)}
      >
        <X className="size-4" />
      </Button>
    </div>
  )
}

export { TodoItem }
