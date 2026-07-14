export type GigEvent = {
  id: string
  date: string
  venue: string
  city: string
  ticketUrl?: string
}

export const UPCOMING_EVENTS: GigEvent[] = []
