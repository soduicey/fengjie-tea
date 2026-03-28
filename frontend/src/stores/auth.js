import { defineStore } from 'pinia'
import { ref } from 'vue'
import { auth } from '../api/services'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token'))

  const login = async (username, password) => {
    const response = await auth.login(username, password)
    token.value = response.token
    user.value = response.user
    localStorage.setItem('token', response.token)
    return response
  }

  const register = async (username, password, name) => {
    return await auth.register(username, password, name)
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
  }

  const isLoggedIn = () => !!token.value

  return {
    user,
    token,
    login,
    register,
    logout,
    isLoggedIn
  }
})
