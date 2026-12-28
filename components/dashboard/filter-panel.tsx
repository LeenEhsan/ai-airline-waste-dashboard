"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cities, flights } from "@/lib/dashboard-data"
import { Filter, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

export interface FilterValues {
  city: string
  airport: string
  flight: string
  year: string
  month: string
  timeRange: string
}

interface FilterPanelProps {
  filters: FilterValues
  onFilterChange: (filters: FilterValues) => void
}

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

const years = ["2024", "2025", "2026"]

const timeRanges = [
  { value: "today", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "year", label: "This Year" },
]

export function FilterPanel({ filters, onFilterChange }: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const updateFilter = (key: keyof FilterValues, value: string) => {
    onFilterChange({ ...filters, [key]: value })
  }

  return (
    <div className="bg-card rounded-xl border border-border p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <span className="font-medium text-card-foreground">Filters</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="lg:hidden"
        >
          {isExpanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </Button>
      </div>

      <div
        className={cn(
          "grid gap-4",
          "lg:grid-cols-6",
          "md:grid-cols-3",
          "grid-cols-2",
          !isExpanded && "hidden lg:grid"
        )}
      >
        <Select value={filters.city} onValueChange={(v) => updateFilter("city", v)}>
          <SelectTrigger>
            <SelectValue placeholder="City" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Cities</SelectItem>
            {cities.map((city) => (
              <SelectItem key={city.id} value={city.id}>
                {city.name} ({city.code})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.airport} onValueChange={(v) => updateFilter("airport", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Airport" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Airports</SelectItem>
            {cities.map((city) => (
              <SelectItem key={city.id} value={city.code}>
                {city.airport}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.flight} onValueChange={(v) => updateFilter("flight", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Flight" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Flights</SelectItem>
            {flights.map((flight) => (
              <SelectItem key={flight.id} value={flight.id}>
                {flight.id} - {flight.route}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.year} onValueChange={(v) => updateFilter("year", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            {years.map((year) => (
              <SelectItem key={year} value={year}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.month} onValueChange={(v) => updateFilter("month", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Month" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Months</SelectItem>
            {months.map((month, index) => (
              <SelectItem key={month} value={(index + 1).toString()}>
                {month}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.timeRange} onValueChange={(v) => updateFilter("timeRange", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Time Range" />
          </SelectTrigger>
          <SelectContent>
            {timeRanges.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
