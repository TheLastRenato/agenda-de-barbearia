import { useCallback, useMemo, useState } from 'react'
import type { Barber, BookingState, BookingStep, ContactInfo, Service } from '../../../types'

const STEP_ORDER: BookingStep[] = ['service', 'barber', 'date', 'time', 'contact', 'confirmation']

const INITIAL_STATE: BookingState = {
  step: 'service',
  service: null,
  barber: null,
  date: null,
  time: null,
  contact: { name: '', phone: '' },
}

export function useBookingFlow(initialService?: Service | null, initialBarber?: Barber | null) {
  const [state, setState] = useState<BookingState>(() => ({
    ...INITIAL_STATE,
    service: initialService ?? null,
    barber: initialBarber ?? null,
    step: initialService ? 'barber' : 'service',
  }))

  const currentIndex = STEP_ORDER.indexOf(state.step)

  const goToStep = useCallback((step: BookingStep) => {
    setState((prev) => ({ ...prev, step }))
  }, [])

  const goNext = useCallback(() => {
    setState((prev) => {
      const idx = STEP_ORDER.indexOf(prev.step)
      const next = STEP_ORDER[Math.min(idx + 1, STEP_ORDER.length - 1)]
      return { ...prev, step: next }
    })
  }, [])

  const goBack = useCallback(() => {
    setState((prev) => {
      const idx = STEP_ORDER.indexOf(prev.step)
      const prevStep = STEP_ORDER[Math.max(idx - 1, 0)]
      return { ...prev, step: prevStep }
    })
  }, [])

  const selectService = useCallback((service: Service) => {
    setState((prev) => ({ ...prev, service, step: 'barber' }))
  }, [])

  const selectBarber = useCallback((barber: Barber) => {
    setState((prev) => ({ ...prev, barber, step: 'date' }))
  }, [])

  const selectDate = useCallback((date: string) => {
    setState((prev) => ({ ...prev, date, time: null, step: 'time' }))
  }, [])

  const selectTime = useCallback((time: string) => {
    setState((prev) => ({ ...prev, time, step: 'contact' }))
  }, [])

  const setContact = useCallback((contact: ContactInfo) => {
    setState((prev) => ({ ...prev, contact }))
  }, [])

  const confirm = useCallback(() => {
    setState((prev) => ({ ...prev, step: 'confirmation' }))
  }, [])

  const reset = useCallback(() => {
    setState(INITIAL_STATE)
  }, [])

  const isComplete = Boolean(
    state.service && state.barber && state.date && state.time
  )

  const progress = useMemo(
    () => (currentIndex + 1) / STEP_ORDER.length,
    [currentIndex]
  )

  return {
    state,
    currentIndex,
    stepOrder: STEP_ORDER,
    progress,
    isComplete,
    goToStep,
    goNext,
    goBack,
    selectService,
    selectBarber,
    selectDate,
    selectTime,
    setContact,
    confirm,
    reset,
  }
}

export type UseBookingFlowReturn = ReturnType<typeof useBookingFlow>
