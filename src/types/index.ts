export interface Service {
  id: string
  name: string
  description: string
  durationMinutes: number
  price: number
  isPlaceholder?: boolean
  featured?: boolean
}

export interface Barber {
  id: string
  name: string
  role: string
  specialties: string[]
  bio: string
  photoUrl?: string
  isPlaceholder?: boolean
}

export interface Testimonial {
  id: string
  authorName: string
  quote: string
  rating: number
  isPlaceholder?: boolean
}

export interface GalleryItem {
  id: string
  category: GalleryCategory
  title: string
  imageUrl?: string
}

export type GalleryCategory = 'corte' | 'barba' | 'combo' | 'ambiente'

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface BusinessInfo {
  name: string
  isPlaceholder: boolean
  address: {
    street: string
    neighborhood: string
    city: string
    state: string
    zip: string
  }
  phoneDisplay: string
  whatsappNumber: string
  instagramHandle: string
  hasParking: boolean | null
  openingHours: { label: string; hours: string }[]
  rating: {
    average: number
    count: number
    isPlaceholder: boolean
  }
}

// --- Booking flow ---

export type BookingStep = 'service' | 'barber' | 'date' | 'time' | 'contact' | 'confirmation'

export interface ContactInfo {
  name: string
  phone: string
}

export interface BookingState {
  step: BookingStep
  service: Service | null
  barber: Barber | null
  date: string | null // ISO date string, e.g. 2026-09-12
  time: string | null // e.g. "15:30"
  contact: ContactInfo
}

export interface TimeSlot {
  time: string
  available: boolean
}
