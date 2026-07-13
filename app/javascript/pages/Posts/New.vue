<template>
    <h1>New post</h1>
    <PostForm
        :loading="postStorage.loading"
        :users="userStorage.users"
        :validationErrors="postStorage.errors"
        submit-label="Create post"
        @submit="handleSubmit"
    />
</template>

<script setup>
import { useRouter } from "vue-router";
import PostForm from "../../components/posts/postForm.vue";
import { usePostStore } from "../../stores/postsStore.js";
import { useUserStore } from "../../stores/userStore.js";
import { onMounted } from "vue";

const postStorage = usePostStore()
const userStorage = useUserStore()
const router = useRouter()

const handleSubmit = async (formData) => {
    try {
        await postStorage.createPost(formData)
        router.push({name: 'posts.index'})
    } catch (error) {
        alert(error.join("\n"))
    }
}

onMounted(async () => {
    await userStorage.fetchUsers()
})

</script>