import { defineStore } from "pinia";
import authServices from "../services/authServices";

export const useAuthStore = defineStore("auth", {
    state:(() => ({
        token: null,
        user: null,
        loading: false,
        errors: [],
        initialized: false
    })),
    actions: {
        async login(credentials){
            const response = await authServices.login(credentials)
            this.token = response.data.token

            localStorage.setItem("token", this.token)

            await this.loadCurrentUser()
        },
        async loadCurrentUser() {
            const response = await authServices.me()

            this.user = response.data

            return this.user
        },
        async restoreSession() {
            this.loading = true
            this.errors = []

            try {
                const token = localStorage.getItem("token")

                if(!token) return

                this.token = token

                await this.loadCurrentUser()
            } catch (err) {
                this.logout()
            } finally {
                this.loading = false
                this.initialized = true
            }
        },
        logout() {
            this.token = null
            this.user = null
            this.errors = null

            localStorage.removeItem("token")
        }
    },
    getters: {
        isAuthenticated: state => !!state.user
    }
})