import { useState } from 'react'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { StickyMobileBar } from './components/layout/StickyMobileBar'
import { Hero } from './sections/Hero'
import { SocialProof } from './sections/SocialProof'
import { Services } from './sections/Services'
import { Barbers } from './sections/Barbers'
import { Gallery } from './sections/Gallery'
import { Experience } from './sections/Experience'
import { Testimonials } from './sections/Testimonials'
import { Location } from './sections/Location'
import { InstagramFeed } from './sections/InstagramFeed'
import { Faq } from './sections/Faq'
import { FinalCta } from './sections/FinalCta'
import { BookingModal } from './features/booking'
import type { Barber, Service } from './types'

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [preselectedService, setPreselectedService] = useState<Service | null>(null)
  const [preselectedBarber, setPreselectedBarber] = useState<Barber | null>(null)

  function openBooking(service?: Service, barber?: Barber) {
    setPreselectedService(service ?? null)
    setPreselectedBarber(barber ?? null)
    setIsBookingOpen(true)
  }

  function closeBooking() {
    setIsBookingOpen(false)
  }

  return (
    <>
      <Header onBookClick={() => openBooking()} />

      <main>
        <Hero onBookClick={() => openBooking()} />
        <SocialProof />
        <Services onSelectService={(service) => openBooking(service)} />
        <Barbers onSelectBarber={(barber) => openBooking(undefined, barber)} />
        <Gallery />
        <Experience />
        <Testimonials />
        <Location />
        <InstagramFeed />
        <Faq />
        <FinalCta onBookClick={() => openBooking()} />
      </main>

      <Footer />

      <StickyMobileBar onBookClick={() => openBooking()} />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={closeBooking}
        initialService={preselectedService}
        initialBarber={preselectedBarber}
      />
    </>
  )
}
