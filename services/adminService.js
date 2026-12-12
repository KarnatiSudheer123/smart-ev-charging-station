import api from './api'

export async function fetchAdminStations() {
  const response = await api.get('/admin/stations')
  return response.data
}

export async function createAdminStation(station) {
  const response = await api.post('/admin/stations', station)
  return response.data
}

export async function updateAdminStation(id, station) {
  const response = await api.put(`/admin/stations/${id}`, station)
  return response.data
}

export async function deleteAdminStation(id) {
  await api.delete(`/admin/stations/${id}`)
}

export async function updateChargerStatus(id, status) {
  const response = await api.patch(`/admin/stations/chargers/${id}/status`, null, {
    params: { status },
  })
  return response.data
}
