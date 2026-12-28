"use client"

import { useState, useMemo } from "react"
import { FilterPanel, type FilterValues } from "@/components/dashboard/filter-panel"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { WasteCharts, HourlyWasteChart } from "@/components/dashboard/waste-charts"
import { CircularScore } from "@/components/dashboard/circular-score"
import { InsightsPanel, InsightDetail } from "@/components/dashboard/insights-panel"
import { Alerts } from "@/components/dashboard/alerts"
import { PredictionsCard, RecommendationsList } from "@/components/dashboard/predictions"
import {
  generateWasteData,
  generateTimeSeriesData,
  generateHourlyData,
  calculateCircularScore,
  aiInsights,
  smartBins,
  recommendations,
  type Insight,
} from "@/lib/dashboard-data"

export default function DashboardPage() {
  const [filters, setFilters] = useState<FilterValues>({
    city: "all",
    airport: "all",
    flight: "all",
    year: "2026",
    month: "1",
    timeRange: "today",
  })

  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null)

  // Generate data based on filters
  const wasteData = useMemo(() => {
    return generateWasteData({
      city: filters.city,
      month: filters.month !== "all" ? parseInt(filters.month) : undefined,
      year: parseInt(filters.year),
    })
  }, [filters])

  const timeSeriesData = useMemo(() => generateTimeSeriesData(7), [])
  const hourlyData = useMemo(() => generateHourlyData(), [])
  const circularScore = useMemo(() => calculateCircularScore(wasteData), [wasteData])

  const handleKpiClick = (cardId: string) => {
    // Find relevant insight for the clicked KPI
    const relevantInsight = aiInsights.find((insight) => {
      if (cardId === "plastic-waste" && insight.title.includes("Plastic")) return true
      if (cardId === "recycling-rate" && insight.title.includes("Recycling")) return true
      return false
    })
    if (relevantInsight) setSelectedInsight(relevantInsight)
  }

  const handleChartClick = (chartId: string) => {
    const relevantInsight = aiInsights.find((insight) => {
      if (chartId === "waste-trend" && insight.type === "prediction") return true
      if (chartId === "waste-composition" && insight.type === "info") return true
      return false
    })
    if (relevantInsight) setSelectedInsight(relevantInsight)
  }

  return (
    <div className="space-y-6 pt-12 lg:pt-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time waste intelligence and sustainability metrics
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Filters */}
      <FilterPanel filters={filters} onFilterChange={setFilters} />

      {/* KPI Cards */}
      <KpiCards data={wasteData} onCardClick={handleKpiClick} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Charts Section - Takes 2 columns on xl */}
        <div className="xl:col-span-2 space-y-6">
          <WasteCharts
            timeSeriesData={timeSeriesData}
            compositionData={{
              paper: wasteData.paper,
              plastic: wasteData.plastic,
              metal: wasteData.metal,
            }}
            onChartClick={handleChartClick}
          />
          <HourlyWasteChart data={hourlyData} onChartClick={() => handleChartClick("hourly")} />
          
          {/* Predictions and Recommendations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PredictionsCard onClick={() => {
              const insight = aiInsights.find(i => i.type === "prediction")
              if (insight) setSelectedInsight(insight)
            }} />
            <RecommendationsList recommendations={recommendations} />
          </div>
        </div>

        {/* Sidebar Section - Takes 1 column on xl */}
        <div className="space-y-6">
          <CircularScore score={circularScore} onClick={() => {
            const insight = aiInsights.find(i => i.type === "success")
            if (insight) setSelectedInsight(insight)
          }} />
          
          {selectedInsight ? (
            <InsightDetail
              insight={selectedInsight}
              onClose={() => setSelectedInsight(null)}
            />
          ) : (
            <InsightsPanel
              insights={aiInsights}
              selectedInsight={selectedInsight}
              onInsightClick={setSelectedInsight}
              onClose={() => setSelectedInsight(null)}
            />
          )}
          
          <Alerts bins={smartBins} />
        </div>
      </div>
    </div>
  )
}
