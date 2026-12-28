"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts"
import {
  Trash2,
  Search,
  Wifi,
  WifiOff,
  AlertTriangle,
  MapPin,
  Clock,
  Cpu,
  Plane,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { smartBins, chartColors, type BinData } from "@/lib/dashboard-data"

export default function SmartBinsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [timeRange, setTimeRange] = useState("today")
  const [selectedBin, setSelectedBin] = useState<BinData | null>(null)

  const filteredBins = smartBins.filter((bin) => {
    const matchesSearch =
      bin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bin.site.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus =
      statusFilter === "all" || bin.status.toLowerCase().replace(" ", "-") === statusFilter
    return matchesSearch && matchesStatus
  })

  const onlineBins = smartBins.filter((b) => b.status === "Online").length
  const totalCapacity = Math.round(
    smartBins.reduce((sum, b) => sum + b.capacity, 0) / smartBins.length
  )
  const alertCount = smartBins.filter((b) => b.capacity >= 75 || b.status !== "Online").length

  // Generate capacity history for detail view
  const generateCapacityHistory = () => {
    const data = []
    for (let i = 6; i >= 0; i--) {
      const hour = new Date()
      hour.setHours(hour.getHours() - i * 2)
      data.push({
        time: hour.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
        capacity: Math.round(30 + Math.random() * 50),
      })
    }
    return data
  }

  return (
    <div className="space-y-6 pt-12 lg:pt-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Smart Bins</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time bin monitoring and waste tracking
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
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

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-chart-2/10">
                <Trash2 className="h-5 w-5 text-chart-2" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Bins</p>
                <p className="text-2xl font-bold text-card-foreground">{smartBins.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-chart-1/10">
                <Wifi className="h-5 w-5 text-chart-1" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Online</p>
                <p className="text-2xl font-bold text-card-foreground">
                  {onlineBins}/{smartBins.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-chart-3/10">
                <Cpu className="h-5 w-5 text-chart-3" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Avg Capacity</p>
                <p className="text-2xl font-bold text-card-foreground">{totalCapacity}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-100">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Alerts</p>
                <p className="text-2xl font-bold text-card-foreground">{alertCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search bins by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="weak-signal">Weak Signal</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bins Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredBins.map((bin) => (
          <BinCard key={bin.id} bin={bin} onClick={() => setSelectedBin(bin)} />
        ))}
      </div>

      {/* Bin Detail Dialog */}
      <Dialog open={!!selectedBin} onOpenChange={() => setSelectedBin(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedBin && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <DialogTitle className="text-xl">{selectedBin.name}</DialogTitle>
                  <StatusBadge status={selectedBin.status} />
                </div>
                <DialogDescription>{selectedBin.site}</DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Capacity Gauge */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Current Capacity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-center py-4">
                        <div className="relative w-32 h-32">
                          <svg className="w-full h-full transform -rotate-90">
                            <circle
                              cx="64"
                              cy="64"
                              r="50"
                              fill="none"
                              stroke="#d1e3df"
                              strokeWidth="12"
                            />
                            <circle
                              cx="64"
                              cy="64"
                              r="50"
                              fill="none"
                              stroke={
                                selectedBin.capacity >= 80
                                  ? "#ef4444"
                                  : selectedBin.capacity >= 60
                                    ? "#f59e0b"
                                    : "#13AA5F"
                              }
                              strokeWidth="12"
                              strokeLinecap="round"
                              strokeDasharray={2 * Math.PI * 50}
                              strokeDashoffset={
                                2 * Math.PI * 50 * (1 - selectedBin.capacity / 100)
                              }
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-card-foreground">
                              {selectedBin.capacity}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Waste Composition</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-40">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={[
                                {
                                  name: "Paper",
                                  value: selectedBin.wasteComposition.paper,
                                  color: chartColors.Paper,
                                },
                                {
                                  name: "Plastic",
                                  value: selectedBin.wasteComposition.plastic,
                                  color: chartColors.Plastic,
                                },
                                {
                                  name: "Metal",
                                  value: selectedBin.wasteComposition.metal,
                                  color: chartColors.Metal,
                                },
                              ]}
                              cx="50%"
                              cy="50%"
                              innerRadius={30}
                              outerRadius={55}
                              dataKey="value"
                            >
                              {[chartColors.Paper, chartColors.Plastic, chartColors.Metal].map(
                                (color, index) => (
                                  <Cell key={`cell-${index}`} fill={color} />
                                )
                              )}
                            </Pie>
                            <Tooltip
                              formatter={(value) => `${value}%`}
                              contentStyle={{
                                backgroundColor: "#fff",
                                border: "1px solid #d1e3df",
                                borderRadius: "8px",
                                fontSize: "12px",
                              }}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex justify-center gap-4 text-xs">
                        <span className="flex items-center gap-1">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: chartColors.Paper }}
                          />
                          Paper {selectedBin.wasteComposition.paper}%
                        </span>
                        <span className="flex items-center gap-1">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: chartColors.Plastic }}
                          />
                          Plastic {selectedBin.wasteComposition.plastic}%
                        </span>
                        <span className="flex items-center gap-1">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: chartColors.Metal }}
                          />
                          Metal {selectedBin.wasteComposition.metal}%
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Capacity History */}
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Capacity History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={generateCapacityHistory()}
                          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#d1e3df" />
                          <XAxis
                            dataKey="time"
                            tick={{ fontSize: 10, fill: "#065064" }}
                            axisLine={{ stroke: "#d1e3df" }}
                          />
                          <YAxis
                            tick={{ fontSize: 10, fill: "#065064" }}
                            axisLine={{ stroke: "#d1e3df" }}
                            tickFormatter={(v) => `${v}%`}
                            domain={[0, 100]}
                          />
                          <Tooltip
                            formatter={(value) => [`${value}%`, "Capacity"]}
                            contentStyle={{
                              backgroundColor: "#fff",
                              border: "1px solid #d1e3df",
                              borderRadius: "8px",
                              fontSize: "12px",
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="capacity"
                            stroke={chartColors.Plastic}
                            fill={chartColors.Plastic}
                            fillOpacity={0.3}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Bin Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-3 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground mb-1">Model</p>
                    <p className="font-medium text-card-foreground">{selectedBin.model}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground mb-1">Aircraft Association</p>
                    <p className="font-medium text-card-foreground">
                      {selectedBin.aircraftAssociation || "None"}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground mb-1">Last Updated</p>
                    <p className="font-medium text-card-foreground">{selectedBin.lastUpdated}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground mb-1">Status</p>
                    <p className="font-medium text-card-foreground">{selectedBin.status}</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function BinCard({ bin, onClick }: { bin: BinData; onClick: () => void }) {
  const isHighCapacity = bin.capacity >= 75

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all hover:shadow-md",
        isHighCapacity && "border-amber-300"
      )}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold text-card-foreground">{bin.name}</h3>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <MapPin className="h-3 w-3" />
              {bin.site}
            </div>
          </div>
          <StatusBadge status={bin.status} />
        </div>

        {/* Capacity Bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted-foreground">Capacity</span>
            <span
              className={cn(
                "font-medium",
                bin.capacity >= 80
                  ? "text-destructive"
                  : bin.capacity >= 60
                    ? "text-amber-500"
                    : "text-chart-2"
              )}
            >
              {bin.capacity}%
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                bin.capacity >= 80
                  ? "bg-destructive"
                  : bin.capacity >= 60
                    ? "bg-amber-500"
                    : "bg-chart-2"
              )}
              style={{ width: `${bin.capacity}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {bin.lastUpdated}
          </span>
          {bin.aircraftAssociation && (
            <span className="flex items-center gap-1">
              <Plane className="h-3 w-3" />
              {bin.aircraftAssociation}
            </span>
          )}
        </div>

        <Button variant="outline" size="sm" className="w-full mt-3 bg-transparent">
          View Details
        </Button>
      </CardContent>
    </Card>
  )
}

function StatusBadge({ status }: { status: BinData["status"] }) {
  const styles = {
    Online: {
      icon: Wifi,
      className: "bg-chart-2/20 text-chart-2 border-chart-2/30",
    },
    "Weak Signal": {
      icon: Wifi,
      className: "bg-amber-100 text-amber-600 border-amber-200",
    },
    Offline: {
      icon: WifiOff,
      className: "bg-red-100 text-red-600 border-red-200",
    },
  }

  const style = styles[status]
  const Icon = style.icon

  return (
    <Badge variant="outline" className={cn("text-xs gap-1", style.className)}>
      <Icon className="h-3 w-3" />
      {status}
    </Badge>
  )
}
