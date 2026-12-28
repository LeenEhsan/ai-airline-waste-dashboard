"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface CircularScoreProps {
  score: number
  onClick?: () => void
}

export function CircularScore({ score, onClick }: CircularScoreProps) {
  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (score / 100) * circumference

  const getScoreColor = (score: number) => {
    if (score >= 70) return { stroke: "#67E26D", text: "text-chart-1", bg: "bg-chart-1/10" }
    if (score >= 50) return { stroke: "#13AA5F", text: "text-chart-2", bg: "bg-chart-2/10" }
    if (score >= 30) return { stroke: "#017260", text: "text-chart-3", bg: "bg-chart-3/10" }
    return { stroke: "#065064", text: "text-chart-4", bg: "bg-chart-4/10" }
  }

  const scoreStyle = getScoreColor(score)

  const getScoreLabel = (score: number) => {
    if (score >= 70) return "Excellent"
    if (score >= 50) return "Good"
    if (score >= 30) return "Fair"
    return "Needs Improvement"
  }

  return (
    <Card 
      className="cursor-pointer transition-all hover:shadow-md"
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-card-foreground">
          Circular Impact Score
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          Overall sustainability performance
        </p>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center py-4">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="64"
                cy="64"
                r="45"
                fill="none"
                stroke="#d1e3df"
                strokeWidth="10"
              />
              {/* Progress circle */}
              <circle
                cx="64"
                cy="64"
                r="45"
                fill="none"
                stroke={scoreStyle.stroke}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={cn("text-3xl font-bold", scoreStyle.text)}>{score}</span>
              <span className="text-xs text-muted-foreground">/ 100</span>
            </div>
          </div>
          <div className={cn("mt-4 px-4 py-2 rounded-full text-sm font-medium", scoreStyle.bg, scoreStyle.text)}>
            {getScoreLabel(score)}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 w-full text-center">
            <div>
              <p className="text-lg font-semibold text-chart-1">35%</p>
              <p className="text-xs text-muted-foreground">Recycled</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-chart-2">28%</p>
              <p className="text-xs text-muted-foreground">Composted</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-chart-3">12%</p>
              <p className="text-xs text-muted-foreground">Reused</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
