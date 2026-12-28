// Pure Sky Dashboard Data - Realistic aviation waste data

export const cities = [
  { id: "jed", name: "Jeddah", code: "JED", airport: "King Abdulaziz International" },
  { id: "ruh", name: "Riyadh", code: "RUH", airport: "King Khalid International" },
  { id: "dxb", name: "Dubai", code: "DXB", airport: "Dubai International" },
  { id: "cai", name: "Cairo", code: "CAI", airport: "Cairo International" },
  { id: "lhr", name: "London", code: "LHR", airport: "Heathrow" },
]

export const flights = [
  { id: "SV112", route: "JED → RUH", departure: "08:00", aircraft: "A320", capacity: 180 },
  { id: "SV330", route: "JED → DXB", departure: "10:30", aircraft: "B787", capacity: 280 },
  { id: "SV215", route: "RUH → CAI", departure: "12:15", aircraft: "A321", capacity: 200 },
  { id: "SV902", route: "JED → LHR", departure: "14:00", aircraft: "B777", capacity: 350 },
  { id: "SV445", route: "DXB → RUH", departure: "16:30", aircraft: "A320", capacity: 180 },
  { id: "SV678", route: "CAI → JED", departure: "18:45", aircraft: "A330", capacity: 250 },
]

export const wasteCategories = ["Paper", "Plastic", "Metal"] as const
export type WasteCategory = (typeof wasteCategories)[number]

export const chartColors = {
  Paper: "#67E26D",
  Plastic: "#13AA5F", 
  Metal: "#017260",
}

export interface WasteData {
  total: number
  paper: number
  plastic: number
  metal: number
  recyclingRate: number
}

export interface FlightWasteData extends WasteData {
  flightId: string
  route: string
  date: string
}

export interface BinData {
  id: string
  name: string
  site: string
  status: "Online" | "Weak Signal" | "Offline"
  capacity: number
  model: string
  aircraftAssociation: string | null
  lastUpdated: string
  wasteComposition: {
    paper: number
    plastic: number
    metal: number
  }
}

// Seeded generator: the same seed always returns the same sample data, so the
// server render and the browser render match.
export function createRandom(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Fixed reference date for the sample data (matches the default filters).
export const SAMPLE_DATE = new Date(2026, 0, 15, 12)

function seedFrom(text: string) {
  let hash = 0
  for (const char of text) hash = (Math.imul(hash, 31) + char.charCodeAt(0)) | 0
  return hash
}

// Generate realistic waste data based on filters
export function generateWasteData(filters: {
  city?: string
  month?: number
  year?: number
}): WasteData {
  const random = createRandom(
    seedFrom(`${filters.city ?? "all"}-${filters.month ?? "all"}-${filters.year ?? "all"}`)
  )
  const baseWaste = 1200 // kg
  const monthMultiplier = filters.month ? 0.8 + (filters.month / 12) * 0.4 : 1
  const total = Math.round(baseWaste * monthMultiplier * (0.9 + random() * 0.2))
  
  return {
    total,
    paper: Math.round(total * 0.35),
    plastic: Math.round(total * 0.45),
    metal: Math.round(total * 0.20),
    recyclingRate: Math.round(42 + random() * 18),
  }
}

export function generateFlightWasteData(): FlightWasteData[] {
  const random = createRandom(2)
  return flights.map((flight) => {
    const baseWaste = flight.capacity * 0.4 // ~0.4kg per passenger
    const total = Math.round(baseWaste * (0.85 + random() * 0.3))
    return {
      flightId: flight.id,
      route: flight.route,
      date: "2026-01-15",
      total,
      paper: Math.round(total * 0.32),
      plastic: Math.round(total * 0.48),
      metal: Math.round(total * 0.20),
      recyclingRate: Math.round(38 + random() * 24),
    }
  })
}

export const smartBins: BinData[] = [
  {
    id: "bin-a-12",
    name: "Bin A - Gate 12",
    site: "Departure Hall - Gate 12",
    status: "Online",
    capacity: 78,
    model: "AeroCycle v1.2",
    aircraftAssociation: null,
    lastUpdated: "3 minutes ago",
    wasteComposition: { paper: 40, plastic: 35, metal: 25 },
  },
  {
    id: "bin-b-a10",
    name: "Bin B - Gate A10",
    site: "Lounge - Access Gate A10",
    status: "Weak Signal",
    capacity: 52,
    model: "AeroCycle v1.2",
    aircraftAssociation: null,
    lastUpdated: "8 minutes ago",
    wasteComposition: { paper: 45, plastic: 40, metal: 15 },
  },
  {
    id: "bin-c-sv112",
    name: "Bin C - Aircraft SV112",
    site: "SV112 - Cabin Rear Section",
    status: "Online",
    capacity: 76,
    model: "AeroCycle v1.1",
    aircraftAssociation: "SV112",
    lastUpdated: "3 minutes ago",
    wasteComposition: { paper: 30, plastic: 50, metal: 20 },
  },
  {
    id: "bin-d-sv215",
    name: "Bin D - Aircraft SV215",
    site: "SV215 - Cabin Front Section",
    status: "Online",
    capacity: 34,
    model: "AeroCycle v1.2",
    aircraftAssociation: "SV215",
    lastUpdated: "2 minutes ago",
    wasteComposition: { paper: 38, plastic: 42, metal: 20 },
  },
  {
    id: "bin-e-b07",
    name: "Bin E - Gate B07",
    site: "Departure Lounge - Gate B07",
    status: "Offline",
    capacity: 14,
    model: "AeroCycle v1.0",
    aircraftAssociation: null,
    lastUpdated: "21 minutes ago",
    wasteComposition: { paper: 35, plastic: 45, metal: 20 },
  },
  {
    id: "bin-f-sv902",
    name: "Bin F - Aircraft SV902",
    site: "SV902 - Cabin Rear Section",
    status: "Online",
    capacity: 89,
    model: "AeroCycle v1.2",
    aircraftAssociation: "SV902",
    lastUpdated: "1 minute ago",
    wasteComposition: { paper: 28, plastic: 52, metal: 20 },
  },
]

export function generateTimeSeriesData(days: number = 7) {
  const random = createRandom(3)
  const data = []
  const now = SAMPLE_DATE
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    const baseWaste = 150 + random() * 50
    
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      Paper: Math.round(baseWaste * 0.35),
      Plastic: Math.round(baseWaste * 0.45),
      Metal: Math.round(baseWaste * 0.20),
      total: Math.round(baseWaste),
    })
  }
  
  return data
}

export function generateHourlyData() {
  const random = createRandom(4)
  const data = []
  for (let hour = 6; hour <= 22; hour += 2) {
    const baseWaste = 20 + random() * 30
    data.push({
      time: `${hour.toString().padStart(2, "0")}:00`,
      waste: Math.round(baseWaste),
      recyclable: Math.round(baseWaste * (0.4 + random() * 0.2)),
    })
  }
  return data
}

// AI Insights data
export interface Insight {
  id: string
  type: "warning" | "success" | "info" | "prediction"
  title: string
  description: string
  action?: string
  metric?: string
  change?: number
}

export const aiInsights: Insight[] = [
  {
    id: "1",
    type: "warning",
    title: "High Plastic Usage Detected",
    description: "Flight SV330 shows 23% higher plastic waste than average for similar routes.",
    action: "Consider switching to biodegradable service items for this route.",
    metric: "48kg",
    change: 23,
  },
  {
    id: "2", 
    type: "success",
    title: "Recycling Rate Improvement",
    description: "Gate A12 bins achieved 62% recycling rate this week, up from 45%.",
    action: "Replicate sorting signage across other gates.",
    metric: "62%",
    change: 17,
  },
  {
    id: "3",
    type: "prediction",
    title: "Weekend Waste Forecast",
    description: "Expected 18% increase in total waste volume due to holiday traffic.",
    action: "Pre-position additional recycling capacity at Gates B01-B12.",
    metric: "+18%",
  },
  {
    id: "4",
    type: "info",
    title: "Metal Recovery Opportunity",
    description: "Analysis shows 12% of metal waste could be recovered through improved sorting.",
    action: "Install dedicated metal collection points at high-traffic gates.",
    metric: "~45kg/day",
  },
]

export const recommendations = [
  {
    id: "1",
    priority: "high",
    title: "Replace Single-Use Plastics on JED-LHR Route",
    impact: "Reduce plastic waste by ~35kg per flight",
    status: "pending",
  },
  {
    id: "2",
    priority: "medium",
    title: "Optimize Meal Portion Sizes",
    impact: "Reduce food-adjacent paper waste by 15%",
    status: "in-progress",
  },
  {
    id: "3",
    priority: "medium",
    title: "Implement Passenger Sorting Education",
    impact: "Increase recycling rate by estimated 8-12%",
    status: "pending",
  },
  {
    id: "4",
    priority: "low",
    title: "Upgrade Legacy Bins at Terminal 2",
    impact: "Improve waste tracking accuracy by 25%",
    status: "completed",
  },
]

// Circular Impact Score calculation
export function calculateCircularScore(wasteData: WasteData): number {
  const recyclingWeight = 0.4
  const compositionWeight = 0.3
  const efficiencyWeight = 0.3
  
  const recyclingScore = wasteData.recyclingRate
  const compositionScore = ((wasteData.paper + wasteData.metal) / wasteData.total) * 100
  const efficiencyScore = Math.min(100, (1 - wasteData.total / 2000) * 100)
  
  return Math.round(
    recyclingScore * recyclingWeight +
    compositionScore * compositionWeight +
    efficiencyScore * efficiencyWeight
  )
}
