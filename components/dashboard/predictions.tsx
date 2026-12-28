"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"
import { Brain, TrendingUp, Calendar, Target } from "lucide-react"
import { cn } from "@/lib/utils"
import { createRandom, SAMPLE_DATE } from "@/lib/dashboard-data"

interface PredictionsCardProps {
  onClick?: () => void
}

// Generate prediction data
const generatePredictionData = () => {
  const random = createRandom(5)
  const data = []
  const today = SAMPLE_DATE
  
  // Historical data (past 7 days)
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      actual: Math.round(140 + random() * 40),
      predicted: null,
      type: "historical",
    })
  }
  
  // Predicted data (next 7 days)
  for (let i = 1; i <= 7; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() + i)
    const baseValue = 160 + (i * 5) // Slight upward trend
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      actual: null,
      predicted: Math.round(baseValue + random() * 20 - 10),
      type: "forecast",
    })
  }
  
  return data
}

const predictionData = generatePredictionData()

export function PredictionsCard({ onClick }: PredictionsCardProps) {
  const avgPredicted = Math.round(
    predictionData
      .filter((d) => d.predicted !== null)
      .reduce((sum, d) => sum + (d.predicted || 0), 0) / 7
  )

  const peakDay = predictionData
    .filter((d) => d.predicted !== null)
    .reduce((max, d) => ((d.predicted || 0) > (max.predicted || 0) ? d : max))

  return (
    <Card className="cursor-pointer transition-all hover:shadow-md" onClick={onClick}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-primary" />
            <CardTitle className="text-base font-semibold text-card-foreground">
              Predictive Analytics
            </CardTitle>
          </div>
          <Badge variant="secondary" className="text-xs">
            AI Powered
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">7-day waste forecast</p>
      </CardHeader>
      <CardContent>
        <div className="h-48 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={predictionData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d1e3df" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 9, fill: "#065064" }}
                axisLine={{ stroke: "#d1e3df" }}
                interval={1}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#065064" }}
                axisLine={{ stroke: "#d1e3df" }}
                tickFormatter={(v) => `${v}kg`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #d1e3df",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                formatter={(value: number, name: string) => [
                  `${value} kg`,
                  name === "actual" ? "Actual" : "Predicted",
                ]}
              />
              <ReferenceLine
                x={predictionData[6].date}
                stroke="#065064"
                strokeDasharray="3 3"
                label={{ value: "Today", fontSize: 10, fill: "#065064" }}
              />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="#13AA5F"
                strokeWidth={2}
                dot={{ fill: "#13AA5F", r: 3 }}
                connectNulls={false}
              />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="#017260"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: "#017260", r: 3 }}
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="p-2 rounded-lg bg-muted text-center">
            <p className="text-xs text-muted-foreground mb-1">Avg Forecast</p>
            <p className="text-lg font-bold text-card-foreground">{avgPredicted} kg</p>
          </div>
          <div className="p-2 rounded-lg bg-muted text-center">
            <p className="text-xs text-muted-foreground mb-1">Peak Day</p>
            <p className="text-lg font-bold text-card-foreground">{peakDay.date}</p>
          </div>
          <div className="p-2 rounded-lg bg-chart-2/10 text-center">
            <p className="text-xs text-muted-foreground mb-1">Confidence</p>
            <p className="text-lg font-bold text-chart-2">87%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface RecommendationsListProps {
  recommendations: Array<{
    id: string
    priority: string
    title: string
    impact: string
    status: string
  }>
}

export function RecommendationsList({ recommendations }: RecommendationsListProps) {
  const priorityStyles = {
    high: { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-100 text-red-700" },
    medium: { bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-100 text-amber-700" },
    low: { bg: "bg-chart-2/10", border: "border-chart-2/30", badge: "bg-chart-2/20 text-chart-2" },
  }

  const statusStyles = {
    pending: "bg-muted text-muted-foreground",
    "in-progress": "bg-chart-4/20 text-chart-4",
    completed: "bg-chart-2/20 text-chart-2",
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-primary" />
          <CardTitle className="text-base font-semibold text-card-foreground">
            AI Recommendations
          </CardTitle>
        </div>
        <p className="text-xs text-muted-foreground">
          Data-driven sustainability actions
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {recommendations.map((rec) => {
          const priority = priorityStyles[rec.priority as keyof typeof priorityStyles]
          const status = statusStyles[rec.status as keyof typeof statusStyles]

          return (
            <div
              key={rec.id}
              className={cn("p-3 rounded-lg border", priority.bg, priority.border)}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-sm font-medium text-card-foreground line-clamp-2">
                  {rec.title}
                </h4>
                <Badge className={cn("text-xs shrink-0", priority.badge)}>
                  {rec.priority}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">{rec.impact}</p>
                <Badge variant="outline" className={cn("text-xs", status)}>
                  {rec.status}
                </Badge>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
