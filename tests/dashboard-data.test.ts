import { describe, expect, it } from "vitest"
import {
  calculateCircularScore,
  createRandom,
  flights,
  generateFlightWasteData,
  generateHourlyData,
  generateTimeSeriesData,
  generateWasteData,
  smartBins,
} from "../lib/dashboard-data"

describe("sample data", () => {
  it("is the same on every render, so the server and browser match", () => {
    const filters = { city: "jed", month: 3, year: 2026 }
    expect(generateWasteData(filters)).toEqual(generateWasteData(filters))
    expect(generateFlightWasteData()).toEqual(generateFlightWasteData())
    expect(generateTimeSeriesData()).toEqual(generateTimeSeriesData())
    expect(generateHourlyData()).toEqual(generateHourlyData())
  })

  it("changes when the filters change", () => {
    expect(generateWasteData({ city: "jed" })).not.toEqual(generateWasteData({ city: "ruh" }))
  })

  it("has one entry for each flight, with parts that add up to the total", () => {
    const data = generateFlightWasteData()
    expect(data.map((d) => d.flightId)).toEqual(flights.map((f) => f.id))
    for (const { total, paper, plastic, metal } of data) {
      expect(Math.abs(paper + plastic + metal - total)).toBeLessThanOrEqual(2)
    }
  })

  it("returns the requested number of days", () => {
    expect(generateTimeSeriesData(7)).toHaveLength(7)
    expect(generateTimeSeriesData(30)).toHaveLength(30)
  })

  it("keeps bin composition at 100 percent", () => {
    for (const { wasteComposition: w } of smartBins) {
      expect(w.paper + w.plastic + w.metal).toBe(100)
    }
  })
})

describe("createRandom", () => {
  it("repeats for the same seed and stays between 0 and 1", () => {
    const [a, b, c] = [createRandom(1), createRandom(1), createRandom(2)]
    const values = Array.from({ length: 100 }, () => a())
    expect(values).toEqual(Array.from({ length: 100 }, () => b()))
    expect(values[0]).not.toBe(c())
    expect(values.every((v) => v >= 0 && v < 1)).toBe(true)
  })
})

describe("calculateCircularScore", () => {
  const waste = { total: 1000, paper: 350, plastic: 450, metal: 200, recyclingRate: 50 }

  it("weights recycling, composition and efficiency", () => {
    // 50 * 0.4 + 55 * 0.3 + 50 * 0.3 = 51.5
    expect(calculateCircularScore(waste)).toBe(52)
  })

  it("goes up with a better recycling rate", () => {
    expect(calculateCircularScore({ ...waste, recyclingRate: 80 })).toBeGreaterThan(
      calculateCircularScore(waste)
    )
  })
})
