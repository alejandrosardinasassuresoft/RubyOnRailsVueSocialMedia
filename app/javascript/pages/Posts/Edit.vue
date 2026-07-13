<template>
    <h1>Edit post</h1>
    <PostForm
        :post="post"
        :loading="postStorage.loading"
        :users="userStorage.users"
        :validationErrors="postStorage.errors"
        submit-label="Update post"
        @submit="handleSubmit"
    />
</template>

<script setup>
import { useRoute, useRouter } from "vue-router";
import PostForm from "../../components/posts/postForm.vue";
import { usePostStore } from "../../stores/postsStore";
import { useUserStore } from "../../stores/userStore";
import { onMounted, ref } from "vue";

const postStorage = usePostStore()
const userStorage = useUserStore()
const router = useRouter()
const route = useRoute()

const post = ref(null)
const postId = route.params.id

const handleSubmit = async (formData) => {
    try {
        await postStorage.updatePost(postId, formData)
        router.push({name: 'posts.index'})
    } catch (error) {
        console.log('error', error);
        
        alert(error.join("\n"))
    }
}

onMounted(async () => {
    await userStorage.fetchUsers()
    const reponse = await postStorage.getPost(postId)
    
    post.value = reponse
})

</script>