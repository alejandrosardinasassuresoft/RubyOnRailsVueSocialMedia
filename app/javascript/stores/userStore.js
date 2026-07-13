import { defineStore } from "pinia";
import userServices from "../services/userServices";

export const useUserStore = defineStore("users", {
    state: () => ({
        users: [],
        loading: false,
        errors: []
    }),

    actions: {
        catchError(error) {
            if (error.response?.status === 422) {
                this.errors = error.response.data.errors
            } else {
                this.errors = ["Something went wrong."]
            }
        
            throw this.errors
        },
        async fetchUsers(){
            this.loading = true
            this.errors = []

            try{
                const response = await userServices.getUsers()

                this.users = response.data.data
            }catch(err){
                this.catchError(err)
            }finally{
                this.loading = false
            }
        },
        async getUser(id){
            this.loading = true
            this.errors = []
            try{
                return await userServices.getUser(id)
            }catch (err){
                this.catchError(err)
            }finally{
                this.loading = false
            }
        },
        async createUser(userData) {
            this.loading = true
            this.error = []

            try{
                const response = await userServices.createUser(userData)
                
                this.users.push(response.data.data)
            }catch(err){
                this.catchError(err)
            }finally{
                this.loading = false
            }
        },
        async updateUser(id, userData){
            this.loading = true
            this.error = []

            try{
                const response = await userServices.updateUser(id, userData)                
            }catch(err){
                this.catchError(err)
            }finally{
                this.loading = false
            }

        },
        async deleteUser(id){
            this.loading = true
            this.error = []

            try{
                await userServices.deleteUser(id)
            }catch(err){
                this.catchError(err)
            }finally{
                this.loading = false
            }
        }
    }
})