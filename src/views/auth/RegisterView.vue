<script setup lang="ts">
import authApi from '@/api/auth-api';
import type { RegisterUser } from '@/interfaces/auth.interface';
import type { Toast } from '@/interfaces/toast.interface';
import { reset } from '@formkit/vue';
import { inject } from 'vue';

   

    const toast = inject<Toast>('toast')
   
    const handleSubmit = async ({password_confirm, ...formData}: RegisterUser) => {
        try {
            const { data } = await authApi.register(formData)
            toast!.open({
                message: data.msg,
                type: 'success'
            })
            reset('registerForm')
        } catch (error: any) {
            toast!.open({
                message: error.response.data.msg,
                type: 'error'
            })
        }
    }

</script>

<template>
    <h1 class="text-6xl font-extrabold text-white text-center mt-10">Crea una cuenta</h1>
    <p class="text-2xl text-white text-center my-5">Crea una cuenta en Appsalon</p>
    
    <FormKit
        id="registerForm"
        type="form"
        :actions="false"
        incomplete-message="No se pudo enviar, revisa las notificaciones"
        @submit="handleSubmit"
    >   

        <FormKit 
            type="text"
            label="Nombre"
            name="name"
            placeholder="Tu nombre"
            validation="required|length:3"
            :validation-messages="{
                required: 'EL nombre es obligatorio',
                length: 'EL nombre es muy corto'
            }"
        />

        <FormKit 
            type="email"
            label="Email"
            name="email"
            placeholder="Email de registro"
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
            placeholder="Password de Usuario - Min 6 caracteres"
            validation="required|length:6"
            :validation-messages="{
                required: 'EL password es obligatorio',
                length: 'El password debe contener al menos 6 caracteres'
            }"
        />

        <FormKit 
            type="password"
            label="Repetir Password"
            name="password_confirm"
            placeholder="Repite el password"
            validation="required|confirm"
            :validation-messages="{
                required: 'Repetir password es obligatorio',
                length: 'Los password no son iguales'
            }"
        />
        
        <FormKit 
            type="submit"    
        >Crear Cuenta</FormKit>

    </FormKit>

</template>