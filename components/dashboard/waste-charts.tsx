"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from "recharts"
import { chartColors } from "@/lib/dashboard-data"

interface WasteChartsProps {
  timeSeriesData: Array<{
    date: string
    Paper: number
    Plastic: number
    Metal: number
    total: number
  }>
  compositionData: {
    paper: number
    plastic: number
    metal: number
  }
  onChartClick?: (chartId: string) => void
}

export function WasteCharts({ timeSeriesData, compositionData, onChartClick }: WasteChartsProps) {
  const pieData = [
    { name: "Paper", value: compositionData.paper, color: chartColors.Paper },
    { name: "Plastic", value: compositionData.plastic, color: chartColors.Plastic },
    { name: "Metal", value: compositionData.metal, color: chartColors.Metal },
  ]

  const total = compositionData.paper + compositionData.plastic + compositionData.metal

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      {/* Waste Trend Chart */}
      <Card 
        className="cursor-pointer transition-all hover:shadow-md"
        onClick={() => onChartClick?.("waste-trend")}
      >
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-card-foreground">
            Waste Trend
          </CardTitle>
          <p className="text-xs text-muted-foreground">Daily waste volume by category</p>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d1e3df" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 11, fill: "#065064" }}
                  axisLine={{ stroke: "#d1e3df" }}
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: "#065064" }}
                  axisLine={{ stroke: "#d1e3df" }}
                  tickFormatter={(value) => `${value}kg`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #d1e3df",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number, name: string) => [`${value} kg`, name]}
                />
                <Area
                  type="monotone"
                  dataKey="Paper"
                  stackId="1"
                  stroke={chartColors.Paper}
                  fill={chartColors.Paper}
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="Plastic"
                  stackId="1"
                  stroke={chartColors.Plastic}
                  fill={chartColors.Plastic}
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="Metal"
                  stackId="1"
                  stroke={chartColors.Metal}
                  fill={chartColors.Metal}
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Waste Composition Chart */}
      <Card 
        className="cursor-pointer transition-all hover:shadow-md"
        onClick={() => onChartClick?.("waste-composition")}
      >
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-card-foreground">
            Waste Composition
          </CardTitle>
          <p className="text-xs text-muted-foreground">Distribution by material type</p>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${Math.round((value / total) * 100)}%`}
                  labelLine={{ stroke: "#065064", strokeWidth: 1 }}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, name: string) => [
                    `${value} kg (${Math.round((value / total) * 100)}%)`,
                    name,
                  ]}
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #d1e3df",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  formatter={(value) => <span style={{ color: "#065064", fontSize: "12px" }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

interface HourlyChartProps {
  data: Array<{ time: string; waste: number; recyclable: number }>
  onChartClick?: () => void
}

export function HourlyWasteChart({ data, onChartClick }: HourlyChartProps) {
  return (
    <Card 
      className="cursor-pointer transition-all hover:shadow-md"
      onClick={onChartClick}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-card-foreground">
          Hourly Waste Pattern
        </CardTitle>
        <p className="text-xs text-muted-foreground">Waste vs recyclable material by hour</p>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d1e3df" />
              <XAxis 
                dataKey="time" 
                tick={{ fontSize: 11, fill: "#065064" }}
                axisLine={{ stroke: "#d1e3df" }}
              />
              <YAxis 
                tick={{ fontSize: 11, fill: "#065064" }}
                axisLine={{ stroke: "#d1e3df" }}
                tickFormatter={(value) => `${value}kg`}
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
                  name === "waste" ? "Total Waste" : "Recyclable",
                ]}
              />
              <Bar dataKey="waste" fill={chartColors.Plastic} radius={[4, 4, 0, 0]} name="waste" />
              <Bar dataKey="recyclable" fill={chartColors.Paper} radius={[4, 4, 0, 0]} name="recyclable" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
