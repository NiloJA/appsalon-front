<script setup lang="ts">
import { RouterLink } from 'vue-router';

    type AuthRoutes = {
        name: string;
        text: string;
    }

    const authRoutes: AuthRoutes[] = [
        { name: 'register', text: 'Crear una cuenta'},
        { name: 'login', text: 'Iniciar Sesion'},
    ]

</script>

<template>
    <div class="mx-auto lg:w-3/5 mt-20">

        <RouterView />

        <nav class="mt-10 flex flex-col intems-center space-y-5 
            lg:flex-row lg:justify-between lg:space-y-0">
            <RouterLink 
                v-for="authRoute in authRoutes"
                class="uppercase font-bold text-white"
                :to="{ name: authRoute.name }"

            >{{ authRoute.text }}</RouterLink>
        </nav>

    </div>
</template>