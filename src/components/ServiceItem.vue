<script setup lang="ts">
import type { Service } from '@/interfaces/service.interface';
import { useAppointmentStore } from '@/stores/appointments';


    defineProps<{
        service: Service;
    }>()

    const appointments = useAppointmentStore()

</script>

<template>
    <div 
        class="p-5 space-y-5 rounded-lg cursor-pointer"
        :class="appointments.isServiceSelected(service.id) ? 'bg-blue-500 text-white': 'bg-white'"
        @click="appointments.onServiceSelected(service)"    
    >
        <p 
          class="text-2xl font-light font-mono text-black"
          :class="appointments.isServiceSelected(service.id) ? 'text-white': 'text-black'"
        >{{ service.name }}</p>

        <p 
            class="text-4xl font-black text-blue-600"
            :class="appointments.isServiceSelected(service.id) ? 'text-white': 'text-blue-600'"
        >${{ service.price }}</p>
    </div>
</template>