import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TodoItem } from '@/components/TodoItem'

const dummyTodos = [
  { id: 1, text: 'React 프로젝트 세팅하기', completed: true },
  { id: 2, text: 'shadcn 컴포넌트 설치', completed: true },
  { id: 3, text: '투두리스트 UI 만들기', completed: false },
  { id: 4, text: 'API 연동하기', completed: false },
  { id: 5, text: '테스트 코드 작성', completed: false },
]

function TodoList() {
  const activeTodos = dummyTodos.filter((todo) => !todo.completed)
  const completedTodos = dummyTodos.filter((todo) => todo.completed)

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-xl">Todo List</CardTitle>
        <div className="relative mt-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input type="text" placeholder="검색..." className="pl-9" />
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
            <div className="flex flex-col gap-1">
              {dummyTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  text={todo.text}
                  completed={todo.completed}
                />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="active" className="mt-4">
            <div className="flex flex-col gap-1">
              {activeTodos.length > 0 ? (
                activeTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    text={todo.text}
                    completed={todo.completed}
                  />
                ))
              ) : (
                <p className="text-muted-foreground text-sm text-center py-4">
                  진행중인 항목이 없습니다
                </p>
              )}
            </div>
          </TabsContent>
          <TabsContent value="completed" className="mt-4">
            <div className="flex flex-col gap-1">
              {completedTodos.length > 0 ? (
                completedTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    text={todo.text}
                    completed={todo.completed}
                  />
                ))
              ) : (
                <p className="text-muted-foreground text-sm text-center py-4">
                  완료된 항목이 없습니다
                </p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

export { TodoList }
