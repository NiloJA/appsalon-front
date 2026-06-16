import servicesApi from "@/api/services-api";
import type { Service } from "@/interfaces/service.interface";
import { defineStore } from "pinia";
import { onMounted, ref } from "vue";



export const useServiceStore = defineStore('services', () => {

    const services = ref<Service[]>([]);

    onMounted(async() => {
        try {
            const { data } = await servicesApi.all()
            services.value = data
        } catch (error) {
            console.log(error)
        }
    })

    return {
        services,
    }
})