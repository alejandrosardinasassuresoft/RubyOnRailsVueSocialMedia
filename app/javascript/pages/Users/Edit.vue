<template>
    <h1>Edit User</h1>
    <UserForm 

        :user="user"
        :loading="userStore.loading"
        :validation-errors="userStore.errors"
        submit-label="Update user"
        @submit="updateUser"
    />
</template>

<script setup>
import { onMounted, ref } from "vue";
import {useRoute, useRouter} from 'vue-router'

import UserForm from "../../components/users/UserForm.vue";
import {useUserStore} from '../../stores/userStore'

const user = ref(null)
const userStore = useUserStore()

const route = useRoute()
const router = useRouter()

const id = route.params.id

onMounted(async () => {
    const response = await userStore.getUser(id)
    user.value = response.data.data
})

async function updateUser(user) {
    try {
        await userStore.updateUser(id, user)

        router.push({name: "users.index"})
    } catch (error) {
        console.log('error', error);
        
        alert(error.join("\n"))
    }
}

</script>