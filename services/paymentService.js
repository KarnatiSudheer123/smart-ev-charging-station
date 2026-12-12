import api from './api'

export async function fetchPayments() {
  const response = await api.get('/payments')
  return response.data
}

export async function createTestPayment(bookingId) {
  const response = await api.post(`/payments/test/${bookingId}`)
  return response.data
}
