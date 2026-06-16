import authApi from "@/api/auth-api";
import { defineStore } from "pinia";
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

interface User {
    id: string;
    name: string;
    email: string;
    admin: boolean;
}


export const useUserStore = defineStore('user', () => {

    const router = useRouter()

    const user = ref<User| null>(null)

    onMounted(async() => {
        try {
            const { data } = await authApi.auth()
            user.value = data
        } catch (error) {
            console.log(error)
        }
    })

    function logout() {
        localStorage.removeItem('AUTH_TOKEN')
        user.value = null
        router.push({ name: 'login'})
    }

    const getUsername = computed(() => user.value?.name ? user.value.name : '')



    return {
        user,
        getUsername,
        logout,
    }
})