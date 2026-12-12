import api from './api'

export async function createBooking(booking) {
  const response = await api.post('/bookings', booking)
  return response.data
}

export async function fetchBookingHistory() {
  const response = await api.get('/bookings')
  return response.data
}

export async function cancelBooking(id) {
  const response = await api.delete(`/bookings/${id}`)
  return response.data
}
