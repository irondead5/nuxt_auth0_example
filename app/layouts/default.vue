<script setup lang="ts">
const authStore = useAuthStore()

onMounted(async () => {
  await authStore.getUser()
})
</script>

<template>
  <div>
    <AppHeader />

    <UMain>
      <slot />
    </UMain>
  </div>
</template>
