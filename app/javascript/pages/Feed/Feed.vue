<template>
    <v-row class="align-center justify-center" density="comfortable">
        <v-col cols="12" xs="4">
            <v-text-field
                :model-value="feedStore.query.search"
                @update:modelValue="feedStore.searchPosts"
                label="Search posts"
                prepend-inner-icon="mdi-magnify"
            />
        </v-col>
    </v-row>
    <v-row class="align-center justify-center" density="comfortable">
        <v-col cols="12" xs="12"  v-for="post in feedStore.posts" :key="post.id">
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
    <v-pagination
        v-model="feedStore.query.page"
        :length="feedStore.pagination.totalPages"
        @update:modelValue="feedStore.changePage"
    />
</template>

<script setup>
import { onMounted } from "vue";
import { useFeedStore } from "../../stores/feedStore";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const feedStore = useFeedStore()

onMounted(async() => {
    feedStore.query.page =
        Number(route.query.page ?? 1);

    feedStore.query.search =
        route.query.search ?? "";

    feedStore.load();

    router.replace({
        query: {
            page: feedStore.query.page,
            search: feedStore.query.search
        }
    });

    await feedStore.fetchFeed()
})
</script>