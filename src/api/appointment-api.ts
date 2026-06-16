import type { IAppointment } from "@/interfaces/appointment.interface"
import { api } from "@/lib/axios"



export default {
    create( data: IAppointment ) {
        const token = localStorage.getItem('AUTH_TOKEN')
        return api.post('/appointments', data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
    }
}