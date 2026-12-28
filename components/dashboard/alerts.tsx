"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Wifi, WifiOff, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { BinData } from "@/lib/dashboard-data"

interface AlertsProps {
  bins: BinData[]
}

export function Alerts({ bins }: AlertsProps) {
  const highCapacityBins = bins.filter((bin) => bin.capacity >= 75)
  const offlineBins = bins.filter((bin) => bin.status === "Offline")
  const weakSignalBins = bins.filter((bin) => bin.status === "Weak Signal")
  const onlineBins = bins.filter((bin) => bin.status === "Online")

  const alerts = [
    ...highCapacityBins.map((bin) => ({
      id: `capacity-${bin.id}`,
      type: "warning" as const,
      message: `${bin.name} is nearly full (${bin.capacity}%)`,
      icon: AlertTriangle,
    })),
    ...offlineBins.map((bin) => ({
      id: `offline-${bin.id}`,
      type: "error" as const,
      message: `${bin.name} is offline`,
      icon: WifiOff,
    })),
    ...weakSignalBins.map((bin) => ({
      id: `weak-${bin.id}`,
      type: "info" as const,
      message: `${bin.name} has weak signal`,
      icon: Wifi,
    })),
  ]

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold text-card-foreground">
            System Alerts
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            {alerts.length} alerts
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.length === 0 ? (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-chart-2/10 border border-chart-2/30">
            <CheckCircle className="h-4 w-4 text-chart-2" />
            <p className="text-sm text-chart-2">All systems operational</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg border",
                alert.type === "warning" && "bg-amber-50 border-amber-200",
                alert.type === "error" && "bg-red-50 border-red-200",
                alert.type === "info" && "bg-chart-4/10 border-chart-4/30"
              )}
            >
              <alert.icon
                className={cn(
                  "h-4 w-4 flex-shrink-0",
                  alert.type === "warning" && "text-amber-500",
                  alert.type === "error" && "text-red-500",
                  alert.type === "info" && "text-chart-4"
                )}
              />
              <p className="text-sm text-card-foreground">{alert.message}</p>
            </div>
          ))
        )}

        <div className="pt-2 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-chart-2" />
              {onlineBins.length} bins online
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              {weakSignalBins.length} weak signal
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              {offlineBins.length} offline
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
