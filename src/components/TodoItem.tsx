import { Checkbox } from '@/components/ui/checkbox'

function TodoItem({ text, completed }: { text: string; completed: boolean }) {
  return (
    <label className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
      <Checkbox defaultChecked={completed} />
      <span className={completed ? 'text-muted-foreground line-through' : ''}>
        {text}
      </span>
    </label>
  )
}

export { TodoItem }
