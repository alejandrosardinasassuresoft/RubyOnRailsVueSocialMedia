<template>
    <form @submit.prevent="handleSubmit">
        <div
            v-if="validationErrors.length"
            class="alert alert-danger"
        >
            <p>Please fix the following errors:</p>
            <ul>
                <li
                    v-for="error in validationErrors"
                    :key="error"
                >
                    {{ error }}
                </li>
            </ul>
        </div>
        <div>
            <label>Name</label>
            <input
                v-model="form.name"
                type="text"
                :disabled="loading"
            />
        </div>
        <div>
            <label>Email</label>
            <input
                v-model="form.email"
                type="email"
                :disabled="loading"
            />
        </div>
        <div>
            <label>Bio</label>
            <textarea
                v-model="form.bio"
                :disabled="loading"
            />
        </div>
        <div>
            <button 
                type="submit"
                :disabled="loading"
            >Save</button>
        </div>
    </form>
</template>

<script setup>
import {reactive, watch} from "vue"
const emit = defineEmits(["submit"])
const props = defineProps({
    user: {
        type: Object,
        default: () => ({
            name: "",
            email: "",
            bio: "",
            // avatar_url: ""
        })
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
  name: "",
  email: "",
  bio: "",
  avatar_url: ""
})

watch(
  () => props.user,
  (newUser) => {
    if (!newUser) return

    form.name = newUser.name
    form.email = newUser.email
    form.bio = newUser.bio
    form.avatar_url = newUser.avatar_url
  },
  { immediate: true }
)

const handleSubmit = () => {
    emit("submit", form)
}
</script>