import { useState, useRef, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface AddTodoButtonProps {
  onAdd: (text: string) => void
}

function AddTodoButton({ onAdd }: AddTodoButtonProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isAdding])

  const handleSubmit = () => {
    if (text.trim()) {
      onAdd(text)
    }
    setText('')
    setIsAdding(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit()
    } else if (e.key === 'Escape') {
      setText('')
      setIsAdding(false)
    }
  }

  if (isAdding) {
    return (
      <div className="mt-2">
        <Input
          ref={inputRef}
          type="text"
          placeholder="새 할 일 입력..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSubmit}
        />
      </div>
    )
  }

  return (
    <div className="mt-2">
      <Button
        variant="ghost"
        className="w-full justify-start text-muted-foreground"
        onClick={() => setIsAdding(true)}
      >
        <Plus className="size-4 mr-2" />새 할 일 추가
      </Button>
    </div>
  )
}

export { AddTodoButton }
