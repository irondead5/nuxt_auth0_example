import { defineStore } from 'pinia'
import type { IUser } from '~/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<IUser | undefined>(undefined)

  const getUser = async () => {
    const response = await $fetch<IUser>('/api/auth/info')
    user.value = response
  }

  return { user, getUser }
})
