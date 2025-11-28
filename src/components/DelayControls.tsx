import { useState, useEffect } from 'react'
import { Slider } from '@/components/ui/slider'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  getDelays,
  setDelays,
  type ApiDelays,
  type ApiName,
} from '@/api/todoApi'
import type { LoadingState, ApiCall } from '@/hooks/useTodos'

const labels: Record<ApiName, string> = {
  getTodos: '조회',
  addTodo: '추가',
  deleteTodo: '삭제',
  toggleTodo: '상태변경',
}

interface DelayControlsProps {
  loading: LoadingState
}

function ProgressBar({ call }: { call: ApiCall }) {
  return (
    <div className="space-y-0.5">
      <div className="text-xs text-muted-foreground font-mono truncate">
        {call.params}
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-primary rounded-full"
          style={{
            width: '100%',
            transform: 'scaleX(0)',
            transformOrigin: 'left',
            animation: `progress ${call.duration}ms linear forwards`,
          }}
        />
      </div>
    </div>
  )
}

function DelayControls({ loading }: DelayControlsProps) {
  const [delays, setLocalDelays] = useState<ApiDelays>(getDelays)

  useEffect(() => {
    setDelays(delays)
  }, [delays])

  const handleChange = (key: ApiName, value: number[]) => {
    setLocalDelays((prev) => ({ ...prev, [key]: value[0] }))
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-sm font-medium">API 지연시간 (ms)</CardTitle>
      </CardHeader>
      <CardContent>
        {(Object.keys(labels) as Array<ApiName>).map((key) => (
          <div key={key} className="space-y-2 py-4 not-last:border-b">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{labels[key]}</span>
              <span className="font-mono">{delays[key]}ms</span>
            </div>
            <Slider
              value={[delays[key]]}
              onValueChange={(value) => handleChange(key, value)}
              max={3000}
              step={100}
            />
            <div className="space-y-2">
              {loading[key].map((call) => (
                <ProgressBar key={call.id} call={call} />
              ))}
            </div>
          </div>
        ))}
      </CardContent>
      <style>{`
        @keyframes progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </Card>
  )
}

export { DelayControls }
