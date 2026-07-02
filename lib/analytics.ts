type GtagEventParams = Record<string, string | number | boolean | undefined>

type GtagWindow = Window & {
  gtag?: (command: "event", eventName: string, params?: GtagEventParams) => void
}

export function trackEvent(eventName: string, params: GtagEventParams = {}) {
  if (typeof window === "undefined") return

  const gtag = (window as GtagWindow).gtag

  if (!gtag) return

  gtag("event", eventName, params)
}
