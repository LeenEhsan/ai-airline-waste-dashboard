"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts"
import {
  Plane,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Filter,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  flights,
  generateFlightWasteData,
  chartColors,
  type FlightWasteData,
} from "@/lib/dashboard-data"

export default function FlightsAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("today")
  const [selectedFlights, setSelectedFlights] = useState<string[]>(["SV112", "SV330"])

  const flightWasteData = useMemo(() => generateFlightWasteData(), [])

  const trackedFlights = flightWasteData.length
  const highestWasteFlight = flightWasteData.reduce((prev, current) =>
    prev.total > current.total ? prev : current
  )
  const totalWaste = flightWasteData.reduce((sum, f) => sum + f.total, 0)

  // Comparison data for selected flights
  const comparisonData = useMemo(() => {
    return selectedFlights.map((flightId) => {
      const flight = flightWasteData.find((f) => f.flightId === flightId)
      return {
        name: flightId,
        total: flight?.total || 0,
        paper: flight?.paper || 0,
        plastic: flight?.plastic || 0,
        metal: flight?.metal || 0,
        recyclingRate: flight?.recyclingRate || 0,
      }
    })
  }, [selectedFlights, flightWasteData])

  // Time series for waste trend
  const wasteTrendData = [
    { time: "08:00", waste: 45, recyclable: 22 },
    { time: "10:00", waste: 68, recyclable: 35 },
    { time: "12:00", waste: 85, recyclable: 42 },
    { time: "14:00", waste: 72, recyclable: 38 },
    { time: "16:00", waste: 95, recyclable: 52 },
    { time: "18:00", waste: 78, recyclable: 40 },
  ]

  const toggleFlightSelection = (flightId: string) => {
    setSelectedFlights((prev) =>
      prev.includes(flightId)
        ? prev.filter((id) => id !== flightId)
        : [...prev, flightId].slice(-3) // Max 3 flights for comparison
    )
  }

  return (
    <div className="space-y-6 pt-12 lg:pt-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Flights Analytics
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            In-flight waste monitoring and comparison
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-chart-2/10">
                <Plane className="h-5 w-5 text-chart-2" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Tracked Flights</p>
                <p className="text-2xl font-bold text-card-foreground">
                  {trackedFlights}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-chart-1/10">
                <TrendingUp className="h-5 w-5 text-chart-1" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Highest Waste Flight</p>
                <p className="text-2xl font-bold text-card-foreground">
                  {highestWasteFlight.flightId}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-chart-3/10">
                <ArrowUpRight className="h-5 w-5 text-chart-3" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Waste</p>
                <p className="text-2xl font-bold text-card-foreground">
                  {totalWaste} kg
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-chart-4/10">
                <TrendingDown className="h-5 w-5 text-chart-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Avg Recycling</p>
                <p className="text-2xl font-bold text-card-foreground">
                  {Math.round(
                    flightWasteData.reduce((s, f) => s + f.recyclingRate, 0) /
                      flightWasteData.length
                  )}
                  %
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Charts - 2 columns */}
        <div className="xl:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <Tabs defaultValue="chart">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold text-card-foreground">
                    Waste Trend
                  </CardTitle>
                  <TabsList>
                    <TabsTrigger value="chart">Chart</TabsTrigger>
                    <TabsTrigger value="data">Data</TabsTrigger>
                  </TabsList>
                </div>
                <TabsContent value="chart" className="mt-4">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={wasteTrendData}
                        margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#d1e3df" />
                        <XAxis
                          dataKey="time"
                          tick={{ fontSize: 11, fill: "#065064" }}
                          axisLine={{ stroke: "#d1e3df" }}
                        />
                        <YAxis
                          tick={{ fontSize: 11, fill: "#065064" }}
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
                        />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="waste"
                          stroke={chartColors.Plastic}
                          strokeWidth={2}
                          dot={{ fill: chartColors.Plastic }}
                          name="Total Waste"
                        />
                        <Line
                          type="monotone"
                          dataKey="recyclable"
                          stroke={chartColors.Paper}
                          strokeWidth={2}
                          dot={{ fill: chartColors.Paper }}
                          name="Recyclable"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>
                <TabsContent value="data" className="mt-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 px-3 text-muted-foreground font-medium">Time</th>
                          <th className="text-right py-2 px-3 text-muted-foreground font-medium">Waste (kg)</th>
                          <th className="text-right py-2 px-3 text-muted-foreground font-medium">Recyclable (kg)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {wasteTrendData.map((row) => (
                          <tr key={row.time} className="border-b">
                            <td className="py-2 px-3">{row.time}</td>
                            <td className="text-right py-2 px-3">{row.waste}</td>
                            <td className="text-right py-2 px-3">{row.recyclable}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </TabsContent>
              </Tabs>
            </CardHeader>
          </Card>

          {/* Flight Comparison */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <CardTitle className="text-base font-semibold text-card-foreground">
                  Flight Comparison
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  {flights.slice(0, 4).map((flight) => (
                    <Button
                      key={flight.id}
                      variant={selectedFlights.includes(flight.id) ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleFlightSelection(flight.id)}
                      className="text-xs"
                    >
                      {flight.id}
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={comparisonData}
                    margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#d1e3df" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11, fill: "#065064" }}
                      axisLine={{ stroke: "#d1e3df" }}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#065064" }}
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
                    />
                    <Legend />
                    <Bar dataKey="paper" fill={chartColors.Paper} name="Paper" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="plastic" fill={chartColors.Plastic} name="Plastic" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="metal" fill={chartColors.Metal} name="Metal" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Recycling comparison */}
              <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                {comparisonData.map((flight) => (
                  <div key={flight.name} className="p-3 rounded-lg bg-muted">
                    <p className="text-sm font-medium text-card-foreground">{flight.name}</p>
                    <div className="mt-2 flex items-end justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">Total Waste</p>
                        <p className="text-lg font-bold text-card-foreground">{flight.total} kg</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Recycling</p>
                        <p className="text-lg font-bold text-chart-2">{flight.recyclingRate}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Flight List - 1 column */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold text-card-foreground">
                  Flight Details
                </CardTitle>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {flightWasteData.map((flight) => (
                <FlightCard
                  key={flight.flightId}
                  flight={flight}
                  isSelected={selectedFlights.includes(flight.flightId)}
                  onClick={() => toggleFlightSelection(flight.flightId)}
                />
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function FlightCard({
  flight,
  isSelected,
  onClick,
}: {
  flight: FlightWasteData
  isSelected: boolean
  onClick: () => void
}) {
  const flightInfo = flights.find((f) => f.id === flight.flightId)
  const isHighWaste = flight.total > 100
  const isGoodPerformance = flight.recyclingRate > 55

  return (
    <div
      className={cn(
        "p-4 rounded-lg border cursor-pointer transition-all",
        isSelected ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-card-foreground">{flight.flightId}</h3>
            {isHighWaste && (
              <Badge variant="destructive" className="text-xs">
                High Waste
              </Badge>
            )}
            {isGoodPerformance && (
              <Badge className="bg-chart-2/20 text-chart-2 text-xs">
                Good Performance
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{flight.route}</p>
        </div>
        <Plane className="h-5 w-5 text-muted-foreground" />
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-xs text-muted-foreground">Total Waste</p>
          <p className="font-semibold text-card-foreground">{flight.total} kg</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Recycling %</p>
          <p className="font-semibold text-chart-2">{flight.recyclingRate}%</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Paper</p>
          <p className="font-medium text-card-foreground">{flight.paper} kg</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Plastic</p>
          <p className="font-medium text-card-foreground">{flight.plastic} kg</p>
        </div>
      </div>
    </div>
  )
}
