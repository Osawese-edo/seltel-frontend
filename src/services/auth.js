import { api } from './api'

export const authService = {
  async login(email, password) {
    const data = await api.post('/auth/login', { email, password })
    return data
  },

  async signup(email, password, passwordConfirmation, fullName = '') {
    const data = await api.post('/auth/signup', {
      email,
      password,
      password_confirmation: passwordConfirmation,
      full_name: fullName,
    })
    return data
  },

  async getMe(token) {
    const authApi = api.withAuth(token)
    return authApi.get('/auth/me')
  },
}
