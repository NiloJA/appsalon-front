<script setup lang="ts">
import authApi from '@/api/auth-api';
import type { Toast } from '@/interfaces/toast.interface';
import { inject, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

   

    const route = useRoute()
    const router = useRouter()
    
    const { token } = route.params

    const toast = inject<Toast>('toast')

    onMounted(async () => {
        try {
            const { data } = await authApi.verifyAccount(token)
            toast?.open({
                message: data.msg,
                type: 'success'
            })
            setTimeout(() => {
                router.push({ name: 'login'})
            }, 5000)
        } catch (error: any) {
            toast?.open({
                message: error.response.data.msg,
                type: 'error'
            })
        }
    })

</script>

<template>
    <h1 class="text-6xl font-extrabold text-white text-center mt-10">Verificar cuenta</h1>
</template>