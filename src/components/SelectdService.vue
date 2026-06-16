<script setup lang="ts">
import type { Service } from '@/interfaces/service.interface';
import { useAppointmentStore } from '@/stores/appointments';


    defineProps<{
        service: Service;
    }>()

    const appointments = useAppointmentStore()

</script>   


<template>
    <div class="border border-gray-600 rounded-lg p-5 flex justify-between items-center">
        <div>
            <p class="text-2xl font-extrabold text-white">{{ service.name }}</p>
            <p class="text-3xl font-black text-blue-500">${{ service.price }}</p>
        </div>

        <button
            type="button"
            class="inline-flex items-center rounded-md bg-red-600
             text-white text-sm px-3 py-2 font-semibold shadow-sm 
             ring-1 ring-inset ring-red-300 hover:bg-red-700 cursor-pointer"
             @click="appointments.onServiceSelected(service)"
        >
            Eliminar
        </button>
    </div>
</template>