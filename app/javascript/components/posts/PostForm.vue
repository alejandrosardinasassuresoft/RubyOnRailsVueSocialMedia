<template>
    <div>
        <ul>
            <li 
                v-for="error in validationErrors" 
                :key="error"
            >
                {{ error }}
            </li>
        </ul>
    </div>

    <v-sheet class="mx-auto" width="300">
        <v-form fast-fail @submit.prevent="handleSubmit">
            <div>
                <v-text-field
                    v-model="form.title"
                    label="Title"
                    :disabled="loading"
                ></v-text-field>
            </div>
            <div>
                <v-text-field
                    v-model="form.body"
                    label="Body"
                    :disabled="loading"
                ></v-text-field>
            </div>
            <div>
                <v-select
                    v-model="form.user_id"
                    :items="users"
                    :rules="[v => !!v || 'Item is required']"
                    item-title="name"
                    item-value="id"
                    label="User"
                    required
                ></v-select>
            </div>
            <div>
                <v-btn class="mt-2" type="submit" block :disabled="loading">{{submitLabel}}</v-btn>
            </div>
        </v-form>
    </v-sheet>

</template>

<script setup>
import { reactive, watch } from "vue";

const emit = defineEmits(["submit"])

const props = defineProps({
    post: {
        type: Object,
        default: () => ({
            title: "",
            body: "",
            user_id: ""
        })
    },
    users: {
        type: Array,
        default: () => []
    },
    loading: {
        type: Boolean,
        default: false
    },
    validationErrors: {
        type: Array,
        default: () => []
    },
    submitLabel: {
        type: String,
        default: "Save User"
    }
})

const form = reactive({
    title: "",
    body: "",
    user_id: null
})

watch(
    () => props.post,
    (newPost) => {
        if (!newPost) return
        
        form.title = newPost.title
        form.body = newPost.body
        form.user_id = newPost.user_id
  },
  { immediate: true }
)


const handleSubmit = () => {
    emit("submit", form)
}
</script>