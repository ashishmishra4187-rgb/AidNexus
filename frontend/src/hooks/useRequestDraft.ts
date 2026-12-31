import { create } from 'zustand'

// In-memory only. Refreshing clears the demo request and its coordinates.
export const useRequestDraft = create(() => ({
  resource: 'Drinking water',
  unit: 'litres',
  quantity: '100',
  people: '50',
  urgency: 'high',
  notes: '',
  lat: '28.7024',
  lng: '77.2741',
}))
