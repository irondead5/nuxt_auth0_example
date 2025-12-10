import { defineStore } from 'pinia'

export const useLayoutStore = defineStore('layout', () => {
  const isLoading = ref<boolean>(false)

  const setIsLoading = (value: boolean) => {
    isLoading.value = value
  }

  return { isLoading, setIsLoading }
})
