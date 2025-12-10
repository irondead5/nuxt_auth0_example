<script setup lang="ts">
const route = useRoute()
const authStore = useAuthStore()

const items = computed(() => {
  const menu = [
    { label: 'Inicio', to: '/' },
    { label: 'Servicios', to: '/#services' },
    { label: 'Contacto', to: '/#about' }
  ]

  if (authStore.user?.user_roles?.length) {
    menu.push({
      label: 'Archivos',
      to: '/files'
    })
  }

  if (authStore.user?.user_roles?.includes('admin')) {
    menu.push({
      label: 'Roles',
      to: '/roles'
    })
  }

  // console.log(authStore.user)
  return menu
})
</script>

<template>
  <UHeader>
    <template #left>
      <NuxtLink to="/">
        <AppLogo class="w-auto h-6 shrink-0" />
      </NuxtLink>
    </template>

    <template #right>
      <UNavigationMenu
        :items="items"
        variant="link"
        class="hidden lg:inline"
      />

      <UButton
        v-if="!authStore.user?.name"
        label="Ingresar"
        color="neutral"
        trailing-icon="i-lucide-arrow-right"
        class="hidden lg:inline-flex"
        external
        to="/auth/login"
      />

      <UButton
        v-if="authStore.user?.name"
        color="neutral"
        trailing-icon="i-lucide-log-out"
        class="hidden lg:inline-flex"
        external
        to="/auth/logout"
      />
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />

      <USeparator class="my-6" />

      <UButton
        label="Ingresar"
        color="neutral"
        to="/signup"
        block
      />
    </template>
  </UHeader>
</template>
