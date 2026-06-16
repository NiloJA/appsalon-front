
import type { RegisterForm } from "@/interfaces/auth.interface"
import { api } from "@/lib/axios"

interface RegisterResponse {
  msg: string
}

interface LoginRequest {
    email: string;
    password: string;
}

export default {
    register(data: RegisterForm) {
        return api.post<RegisterResponse>('/auth/register', data)
    },
    verifyAccount(token: string | any) {
        return api.get<{msg: string}>(`/auth/verify/${token}`)
    },
    login(data: LoginRequest) {
        return api.post<{token: string}>('/auth/login', data)
    },
    auth() {
        const token = localStorage.getItem('AUTH_TOKEN')
        return api.get('/auth/user', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
    },
}