<script setup lang="ts">
import SelectdService from '@/components/SelectdService.vue';
import { useAppointmentStore } from '@/stores/appointments';
import { ref } from 'vue';
import VueTailwindDatepicker from "vue-tailwind-datepicker";



    const appointments = useAppointmentStore()

    const formatter = ref({
        date: 'DD/MM/YYYY',
        month: 'MMM'
    })

    const disableDate = (date: Date) => {
        const today = new Date()
        return date < today || date.getMonth() > today.getMonth() + 1 || [0,6].includes(date.getDay())
    }

</script>


<template>
    <h2 class="text-4xl font-extrabold text-white mt-10">Detalles Cita y Resumen</h2>
    <p class="text-white text-lg mt-5">A continuación verifica la información y confirma tu cita</p>
    <h3 class="text-3xl font-extrabold text-white">Servicios</h3>

    <p v-if="appointments.noServiceSelected" class="text-white text-2xl text-center">No hay servicios seleccionados</p>

    <div v-else class="grid gap-5">
        <SelectdService 
            v-for="service in appointments.services"
            :key="service.id"
            :service="service"
        />

        <p class="text-right text-white text-2xl">
            Total a pagar: 
            <span class="font-black">
                ${{ appointments.totalAmount }}
            </span>
        </p>

    </div>

    <div class="space-y-8" v-if="!appointments.noServiceSelected">
        <h3 class="text-3xl font-extrabold text-white">Fecha y Hora</h3>

        <div class="lg:flex gap-5 items-start">
            <div class="w-10 sm:w-full lg:w-96 flex justify-center rounded-lg">

              <vue-tailwind-datepicker 
                :disable-date="disableDate"
                i18n="es-mx"
                as-single
                no-input
                :formatter="formatter"
                v-model="appointments.date" 
              />
            </div>
            <div class="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-5 mt-10 lg:mt-0">
                <button
                    v-for="hour in appointments.hours"
                    class="block text-blue-500 rounded-lg text-xl font-black p-3 "
                    :class="appointments.time === hour ? 'bg-blue-500 text-white': 'bg-white'"
                    @click="appointments.time = hour"
                >
                    {{ hour }}
                </button>
            </div>
        </div>
        
        <div v-if="appointments.isValidReservation" class="flex justify-end">
            <button
                class="w-10 md:w-auto bg-blue-500 hover:bg-blue-700 cursor-pointer p-3 rounded-lg uppercase font-black text-white"
                @click="appointments.createAppointment"
            >
                Confirmar Reservación
            </button>
        </div>
    </div>


</template>