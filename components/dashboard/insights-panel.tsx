"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  AlertTriangle,
  CheckCircle,
  Info,
  TrendingUp,
  Lightbulb,
  X,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Insight } from "@/lib/dashboard-data"

interface InsightsPanelProps {
  insights: Insight[]
  selectedInsight: Insight | null
  onInsightClick: (insight: Insight) => void
  onClose: () => void
}

const insightStyles = {
  warning: {
    icon: AlertTriangle,
    color: "text-amber-500",
    bg: "bg-amber-50",
    border: "border-amber-200",
    badge: "bg-amber-100 text-amber-700",
  },
  success: {
    icon: CheckCircle,
    color: "text-chart-2",
    bg: "bg-chart-2/10",
    border: "border-chart-2/30",
    badge: "bg-chart-2/20 text-chart-2",
  },
  info: {
    icon: Info,
    color: "text-chart-4",
    bg: "bg-chart-4/10",
    border: "border-chart-4/30",
    badge: "bg-chart-4/20 text-chart-4",
  },
  prediction: {
    icon: TrendingUp,
    color: "text-chart-3",
    bg: "bg-chart-3/10",
    border: "border-chart-3/30",
    badge: "bg-chart-3/20 text-chart-3",
  },
}

export function InsightsPanel({ insights, selectedInsight, onInsightClick, onClose }: InsightsPanelProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <CardTitle className="text-base font-semibold text-card-foreground">
              AI Insights
            </CardTitle>
          </div>
          <Badge variant="secondary" className="text-xs">
            {insights.length} active
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {insights.map((insight) => {
          const style = insightStyles[insight.type]
          const Icon = style.icon
          const isSelected = selectedInsight?.id === insight.id

          return (
            <div
              key={insight.id}
              className={cn(
                "p-3 rounded-lg border cursor-pointer transition-all",
                style.bg,
                style.border,
                isSelected && "ring-2 ring-primary"
              )}
              onClick={() => onInsightClick(insight)}
            >
              <div className="flex items-start gap-3">
                <Icon className={cn("h-5 w-5 mt-0.5 flex-shrink-0", style.color)} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-card-foreground truncate">
                      {insight.title}
                    </h4>
                    {insight.metric && (
                      <Badge className={cn("text-xs shrink-0", style.badge)}>
                        {insight.metric}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {insight.description}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

interface InsightDetailProps {
  insight: Insight
  onClose: () => void
}

export function InsightDetail({ insight, onClose }: InsightDetailProps) {
  const style = insightStyles[insight.type]
  const Icon = style.icon

  return (
    <Card className={cn("border-2", style.border)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon className={cn("h-5 w-5", style.color)} />
            <CardTitle className="text-base font-semibold text-card-foreground">
              Smart Insight
            </CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold text-card-foreground mb-2">{insight.title}</h3>
          <p className="text-sm text-muted-foreground">{insight.description}</p>
        </div>

        {insight.metric && (
          <div className={cn("p-3 rounded-lg", style.bg)}>
            <p className="text-xs text-muted-foreground mb-1">Key Metric</p>
            <p className={cn("text-2xl font-bold", style.color)}>{insight.metric}</p>
            {insight.change !== undefined && (
              <p className="text-xs text-muted-foreground">
                {insight.change > 0 ? "+" : ""}{insight.change}% from baseline
              </p>
            )}
          </div>
        )}

        {insight.action && (
          <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
            <div className="flex items-start gap-2">
              <Lightbulb className="h-4 w-4 text-primary mt-0.5" />
              <div>
                <p className="text-xs font-medium text-primary mb-1">Recommended Action</p>
                <p className="text-sm text-card-foreground">{insight.action}</p>
              </div>
            </div>
          </div>
        )}

        <Button className="w-full bg-transparent" variant="outline">
          View Detailed Analysis
        </Button>
      </CardContent>
    </Card>
  )
}
