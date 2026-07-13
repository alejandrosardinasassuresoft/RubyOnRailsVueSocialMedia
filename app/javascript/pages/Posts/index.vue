<template>
    <h1>Posts</h1>

    <v-row class="align-center justify-center" density="comfortable">
        <v-col cols="12" md="4"  v-for="post in postStore.posts" :key="post.id">
            <v-card
                append-icon="mdi-delete"
                class="mx-auto"
                prepend-icon="mdi-account"
                :subtitle="post.user.name"
                :title="post.title"
                link
                @click="handleNavigateToEdit(post.id)"
            >
                <template v-slot:append >
                    <v-icon color="danger" icon="mdi-delete" 
                    @click.stop="handleDeletePost(post.id)"></v-icon>
                </template>
                <v-card-text>{{post.body}}</v-card-text>
            </v-card>
        </v-col>
    </v-row>

</template> 

<script setup>
import { onMounted } from "vue";
import { usePostStore } from "../../stores/postsStore";
import { useRouter } from "vue-router";

const postStore = usePostStore()
const router = useRouter()

const handleNavigateToEdit = (postId) => {
    router.push({ name: 'posts.edit', params: { id: postId } })
}

const handleDeletePost = async (id) => {
    const confirmed = window.confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmed) {
        return;
    }
    
    
    try {
        await postStore.deletePost(id)
        await postStore.fetchPosts()
    } catch (error) {
        alert(error.join("\n"))
    }
}

onMounted(async () => {
    await postStore.fetchPosts()
})
</script>