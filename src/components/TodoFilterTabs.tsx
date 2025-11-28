import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { ReactNode } from 'react'
import type { TodoFilter } from '@/api/todoApi'

interface TodoFilterTabsProps {
  value: TodoFilter
  onValueChange: (value: TodoFilter) => void
  children: ReactNode
}

function TodoFilterTabs({
  value,
  onValueChange,
  children,
}: TodoFilterTabsProps) {
  return (
    <Tabs value={value} onValueChange={(v) => onValueChange(v as TodoFilter)}>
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
      <TabsContent value={value} className="mt-4">
        {children}
      </TabsContent>
    </Tabs>
  )
}

export { TodoFilterTabs }
