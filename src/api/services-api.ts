import type { Service } from "@/interfaces/service.interface"
import { api } from "@/lib/axios"



export default {
    all() {
        return api.get<Service[]>('/services')
    }
}