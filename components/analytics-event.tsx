"use client"

import { useEffect } from "react"

import { trackEvent } from "@/lib/analytics"

type AnalyticsEventProps = {
  eventName: string
  params?: Record<string, string | number | boolean | undefined>
}

export function AnalyticsEvent({ eventName, params = {} }: AnalyticsEventProps) {
  useEffect(() => {
    trackEvent(eventName, params)
  }, [eventName, params])

  return null
}
