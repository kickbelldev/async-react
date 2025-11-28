import { TodoList } from '@/components/TodoList'
import { DelayControls } from '@/components/DelayControls'
import { useTodos } from '@/hooks/useTodos'

function App() {
  const {
    todos,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    handleToggle,
    handleAdd,
    handleDelete,
    loading,
  } = useTodos()

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4 p-4">
      <TodoList
        todos={todos}
        filter={filter}
        setFilter={setFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onToggle={handleToggle}
        onAdd={handleAdd}
        onDelete={handleDelete}
      />
      <DelayControls loading={loading} />
    </div>
  )
}

export default App
