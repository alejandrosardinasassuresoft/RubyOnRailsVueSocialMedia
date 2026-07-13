<template>
    <div><h1>Create User</h1></div>
    <UserForm 
        :loading="userStore.loading"
        :validation-errors="userStore.errors"
        submit-label="Create User"
        @submit="saveUser"
    />
</template>

<script setup>
import {useRouter} from 'vue-router'
import {useUserStore} from '../../stores/userStore'

import UserForm from '../../components/users/UserForm.vue'

const userStore = useUserStore()
const router = useRouter()

async function saveUser(user){
    try {
        await userStore.createUser(user)

        router.push({name: "users.index"})
    } catch (error) {
        alert(error.join("\n"))
    }
}
</script>