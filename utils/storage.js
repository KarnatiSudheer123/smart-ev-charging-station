const TOKEN_KEY = 'ev-access-token'
const USER_KEY = 'ev-current-user'

export const getAccessToken = () => localStorage.getItem(TOKEN_KEY)

export const setSession = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token)
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  }
}

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export const getCurrentUser = () => {
  const storedUser = localStorage.getItem(USER_KEY)
  if (!storedUser) return null

  try {
    return JSON.parse(storedUser)
  } catch {
    clearSession()
    return null
  }
}
