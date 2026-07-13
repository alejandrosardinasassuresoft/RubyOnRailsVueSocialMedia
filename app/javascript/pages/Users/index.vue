<template>
    <div>
        <h1>Users</h1>

        <p v-if="store.loading">
            Loading...
        </p>

        <p v-else-if="store.errors.lenght > 0">
            Something went wrong.
        </p>

        <ul v-else>
            <li 
                v-for="user in store.users"
                :key="user.id"
            >
                {{user.name}}

                <RouterLink
                    :to="{
                        name: 'users.edit',
                        params: {id: user.id}
                    }"
                >
                    Edit
                </RouterLink>

                <button @click="deleteUser(user.id)">
                    Delete
                </button>
            </li>
        </ul>
    </div>
</template>

<script setup>
import {onMounted} from 'vue'
import {useUserStore} from '../../stores/userStore'
import { RouterLink } from "vue-router"

const store = useUserStore()

const deleteUser = async (id) =>{
    const confirmed = window.confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmed) {
        return;
    }
    
    await store.deleteUser(id)
    await store.fetchUsers()
}

onMounted(async () => {
    await store.fetchUsers()
})
</script>