<script lang="ts" setup>
const layoutStore = useLayoutStore()
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="layoutStore.isLoading"
        class="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-gray-900/50 backdrop-blur-[2px]"
      >
        <!-- Spinner -->
        <div class="relative flex items-center justify-center">
          <!-- Anillo exterior (track) -->
          <svg
            class="h-12 w-12 text-gray-600/50"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-75"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
          </svg>

          <!-- Anillo interior animado (spinner) -->
          <svg
            class="absolute h-12 w-12 animate-spin text-primary-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-100"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
              stroke-dasharray="80"
              stroke-dashoffset="60"
            />
          </svg>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>

</style>
