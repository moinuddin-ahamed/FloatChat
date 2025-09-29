"use client"

import { useState, useEffect, useCallback } from "react"

interface ArgoFloat {
  id: string
  properties: {
    wmo_id: string
    platform_type: string
    status: string
    last_location_date: number
    data_mode: string
    ocean_region: string
  }
  geometry: {
    coordinates: [number, number, number] // [longitude, latitude, depth]
  }
}

interface FloatResponse {
  features: ArgoFloat[]
}

// Mock Argo float data for Indian Ocean region
const mockFloatData: ArgoFloat[] = [
  {
    id: "float_001",
    properties: {
      wmo_id: "2902746",
      platform_type: "APEX",
      status: "active",
      last_location_date: Date.now() - 86400000, // 1 day ago
      data_mode: "real-time",
      ocean_region: "Indian Ocean",
    },
    geometry: {
      coordinates: [75.5, 15.2, 0], // Bay of Bengal
    },
  },
  {
    id: "float_002",
    properties: {
      wmo_id: "2902847",
      platform_type: "NOVA",
      status: "active",
      last_location_date: Date.now() - 172800000, // 2 days ago
      data_mode: "delayed-mode",
      ocean_region: "Indian Ocean",
    },
    geometry: {
      coordinates: [88.3, 12.8, 0], // Bay of Bengal
    },
  },
  {
    id: "float_003",
    properties: {
      wmo_id: "2902948",
      platform_type: "APEX_BGC",
      status: "active",
      last_location_date: Date.now() - 259200000, // 3 days ago
      data_mode: "real-time",
      ocean_region: "Arabian Sea",
    },
    geometry: {
      coordinates: [65.2, 18.5, 0], // Arabian Sea
    },
  },
  {
    id: "float_004",
    properties: {
      wmo_id: "2903049",
      platform_type: "SOLO",
      status: "active",
      last_location_date: Date.now() - 345600000, // 4 days ago
      data_mode: "delayed-mode",
      ocean_region: "Indian Ocean",
    },
    geometry: {
      coordinates: [95.7, 5.3, 0], // Eastern Indian Ocean
    },
  },
  {
    id: "float_005",
    properties: {
      wmo_id: "2903150",
      platform_type: "APEX_BGC",
      status: "active",
      last_location_date: Date.now() - 432000000, // 5 days ago
      data_mode: "real-time",
      ocean_region: "Indian Ocean",
    },
    geometry: {
      coordinates: [78.9, -10.2, 0], // Southern Indian Ocean
    },
  },
]

export function useFloatData(timeRangeDays = 7) {
  const [floats, setFloats] = useState<ArgoFloat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<number | null>(null)

  const fetchFloats = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const now = Date.now()
      const timeRangeMs = timeRangeDays * 24 * 60 * 60 * 1000
      const cutoffTime = now - timeRangeMs

      // Filter floats by time range
      const validFloats = mockFloatData.filter((float) => {
        return float.properties.last_location_date >= cutoffTime
      })

      setFloats(validFloats)
      setLastUpdated(Date.now())
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch float data")
      console.error("Float data fetch error:", err)
      setFloats([])
    } finally {
      setLoading(false)
    }
  }, [timeRangeDays])

  // Initial fetch and periodic updates
  useEffect(() => {
    fetchFloats()

    // Update every 10 minutes
    const interval = setInterval(fetchFloats, 10 * 60 * 1000)

    return () => clearInterval(interval)
  }, [fetchFloats])

  return {
    floats,
    loading,
    error,
    lastUpdated,
    refetch: fetchFloats,
  }
}
