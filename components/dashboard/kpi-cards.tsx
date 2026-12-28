"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Recycle, Scale, BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { WasteData } from "@/lib/dashboard-data"

interface KpiCardsProps {
  data: WasteData
  onCardClick?: (cardId: string) => void
}

export function KpiCards({ data, onCardClick }: KpiCardsProps) {
  const kpis = [
    {
      id: "total-waste",
      title: "Total Waste Today",
      value: `${(data.total / 1000).toFixed(1)} tons`,
      change: -3.2,
      icon: Scale,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      id: "recycling-rate",
      title: "Recycling Rate",
      value: `${data.recyclingRate}%`,
      change: 5.4,
      icon: Recycle,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      id: "paper-waste",
      title: "Paper Waste",
      value: `${data.paper} kg`,
      change: -1.8,
      icon: BarChart3,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      id: "plastic-waste",
      title: "Plastic Waste",
      value: `${data.plastic} kg`,
      change: 2.1,
      icon: BarChart3,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      id: "metal-waste",
      title: "Metal Waste",
      value: `${data.metal} kg`,
      change: -0.5,
      icon: BarChart3,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
      {kpis.map((kpi) => (
        <Card
          key={kpi.id}
          className="cursor-pointer transition-all hover:shadow-md hover:border-primary/30"
          onClick={() => onCardClick?.(kpi.id)}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className={cn("p-2 rounded-lg", kpi.bgColor)}>
                <kpi.icon className={cn("h-4 w-4", kpi.color)} />
              </div>
              <div className="flex items-center gap-1 text-xs">
                {kpi.change > 0 ? (
                  <>
                    <TrendingUp className="h-3 w-3 text-destructive" />
                    <span className="text-destructive">+{kpi.change}%</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="h-3 w-3 text-chart-2" />
                    <span className="text-chart-2">{kpi.change}%</span>
                  </>
                )}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mb-1">{kpi.title}</p>
            <p className="text-xl font-bold text-card-foreground">{kpi.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
