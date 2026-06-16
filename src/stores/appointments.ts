import appointmentApi from '@/api/appointment-api';
import type { Service } from '@/interfaces/service.interface';
import { defineStore } from 'pinia'
import { computed, onMounted, ref } from 'vue';



export const useAppointmentStore = defineStore('appointments', () => {

    const services = ref<Service[]>([])
    const date = ref('')
    const time = ref('')
    const hours = ref<string[]>([])

    onMounted(() => {
        const startHour = 10
        const endHour = 19
        for (let hour = startHour; hour <= endHour; hour++) {
            hours.value.push(hour + ':00')
        }
    })


    function onServiceSelected(service: Service) {
        if (services.value.some(selectedService => selectedService.id === service.id)) {
            services.value = services.value.filter(selectedService => selectedService.id !== service.id)
        } else {
            if (services.value.length === 2) return;
            services.value.push(service)
        }

    }

    async function createAppointment() {
        const appointment = {
            services: services.value.map(service => service.id),
            date: date.value,
            time: time.value,
            totalAmount: totalAmount.value,
        }

        await appointmentApi.create(appointment)
    }

    const isServiceSelected = computed(() => {
        return (id: Service['id']) => services.value.some(service => service.id === id)
    })

    const noServiceSelected = computed(() => services.value.length === 0)

    const totalAmount = computed(() => {
        return services.value.reduce((total, service) => total + Number(service.price), 0)
    })

    const isValidReservation = computed(() => {
        return services.value.length && date.value.length && time.value.length
    })

    return {
        services,
        date,
        hours,
        time,
        onServiceSelected,
        isServiceSelected,
        totalAmount,
        noServiceSelected,
        isValidReservation,
        createAppointment,
    }
})