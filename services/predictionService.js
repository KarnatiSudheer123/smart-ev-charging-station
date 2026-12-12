import api from './api'

export async function fetchPrediction(stationId, targetTime) {
  const response = await api.get('/predictions', {
    params: {
      stationId,
      targetTime,
    },
  })
  return response.data
}
