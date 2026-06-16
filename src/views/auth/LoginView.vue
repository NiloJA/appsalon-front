<script setup lang="ts">
import authApi from '@/api/auth-api';
import type { Toast } from '@/interfaces/toast.interface';
import { inject } from 'vue';
import { useRouter } from 'vue-router';


    interface Login {
        email: string;
        password: string;
    }

    const router = useRouter()

    const toast = inject<Toast>('toast')

    const handleSubmit = async (loginData: Login) => {
        try {
            const { data: { token } } = await authApi.login(loginData)
            localStorage.setItem('AUTH_TOKEN', token)
            router.push({name: 'my-appointments'})
        } catch (error: any) {
            toast?.open({
                message: error.response.data.msg,
                type: 'error',
            })
        }
    }

</script>

<template>
     <h1 class="text-6xl font-extrabold text-white text-center mt-10">Inicias Sesión</h1>
        <p class="text-2xl text-white text-center my-5">Si tienes una cuenta, inicia sesión</p>
        
        <FormKit
            id="loginForm"
            type="form"
            :actions="false"
            incomplete-message="No se pudo enviar, revisa las notificaciones"
            @submit="handleSubmit"
        >   
    
           
    
            <FormKit 
                type="email"
                label="Email"
                name="email"
                placeholder="Email de usuario"
                validation="required|email"
                :validation-messages="{
                    required: 'EL email es obligatorio',
                    length: 'Email no valido'
                }"
            />
    
            <FormKit 
                type="password"
                label="Password"
                name="password"
                placeholder="Password de Usuario"
                validation="required"
                :validation-messages="{
                    required: 'EL password es obligatorio',
                }"
            />
    
           
            <FormKit 
                type="submit"    
            >Iniciar Sesión</FormKit>
    
        </FormKit>
</template>