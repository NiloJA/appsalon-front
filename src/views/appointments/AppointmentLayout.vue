<script setup lang="ts">
import { useUserStore } from '@/stores/user';
import { RouterLink, RouterView } from 'vue-router';

const user = useUserStore()

</script>

<template>
    <div>
        <h1 class="text-2xl lg:text-6xl font-black text-white">App Salón</h1>

        <div class="flex flex-col space-y-5">
            <div class="flex justify-end gap-2 items-center">
                <p class="text-white">Hola: {{ user.getUsername.toUpperCase() }}</p>
                <button
                    type="button"
                    class="bg-red-600 hover:bg-red-700 p-2 text-white uppercase text-xs font-extrabold rounded-lg"
                    @click="user.logout"
                >Cerra sesión</button>
            </div>

            <nav class="flex gap-2 items-center justify-end">

              <RouterLink
                class="p-3 text-gray-200 uppercase text-xs font-black rounded-lg bg-blue-500 hover:bg-blue-700"
                :to="{name: 'my-appointments'}"
              >Mis citas</RouterLink>

              <RouterLink
                :to="{ name: 'new-appointment'}"
                class="p-3 text-gray-200 uppercase text-xs font-black rounded-lg bg-blue-500 hover:bg-blue-700"
              >
                Nueva cita
              </RouterLink>

            </nav>

        </div>

        <main>
            <RouterView />
        </main>

    </div>
</template>