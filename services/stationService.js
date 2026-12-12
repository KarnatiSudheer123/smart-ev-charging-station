import api from './api'

export async function fetchStations({ latitude, longitude, radiusKm } = {}) {
  const params = {}
  if (latitude != null) params.latitude = latitude
  if (longitude != null) params.longitude = longitude
  if (radiusKm != null) params.radiusKm = radiusKm
  const response = await api.get('/stations', { params })
  return response.data
}

export async function fetchStationById(id, { latitude, longitude } = {}) {
  const response = await api.get(`/stations/${id}`, {
    params: {
      latitude,
      longitude,
    },
  })
  return response.data
}
