import api from './api'

export async function login(email, password) {
  const response = await api.post('/auth/login', { email, password })
  return response.data
}

export async function register({ fullName, email, mobileNumber, password }) {
  const response = await api.post('/auth/register', {
    fullName,
    email,
    mobileNumber,
    password,
  })
  return response.data
}
