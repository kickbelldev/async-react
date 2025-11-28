import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { ReactNode } from 'react'

interface TodoFilterTabsProps {
  allContent: ReactNode
  activeContent: ReactNode
  completedContent: ReactNode
}

function TodoFilterTabs({
  allContent,
  activeContent,
  completedContent,
}: TodoFilterTabsProps) {
  return (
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
        {allContent}
      </TabsContent>
      <TabsContent value="active" className="mt-4">
        {activeContent}
      </TabsContent>
      <TabsContent value="completed" className="mt-4">
        {completedContent}
      </TabsContent>
    </Tabs>
  )
}

export { TodoFilterTabs }

