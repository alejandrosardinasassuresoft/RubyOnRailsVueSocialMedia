import { defineStore } from "pinia";
import postServices from "../services/postServices";

export const usePostStore = defineStore("posts", {
    state: () => ({
        posts: [],
        loading: false,
        errors: [],
        // user_id: ""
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
        async fetchPosts() {
            this.loading = true
            this.errors = []

            try {
                const response = await postServices.getPosts()  

                this.posts = response.data
            } catch (error) {
                this.catchError(error)
            }finally{
                this.loading = false
            }
        },
        async getPost(id) {
            this.loading = true
            this.errors = []

            try {
                const response = await postServices.getPost(id)
                                
                return response.data
            } catch (error) {
                this.catchError(error)
            }finally{
                this.loading = false
            }
        },
        async createPost(postData) {
            this.loading = true
            this.errors = []

            try {
                const response = await postServices.createPost(postData)

                this.posts.push(response.data.data)
            } catch (error) {
                this.catchError(error)
            }finally{
                this.loading = false
            }
        },
        async updatePost(id, postData) {
            this.loading = true
            this.errors = []

            try {
                await postServices.updatePost(id, postData)
            } catch (error) {
                this.catchError(error)
            }finally{
                this.loading = false
            }
        },
        async deletePost(id) {
            this.loading = true
            this.errors = []

            try {
                await postServices.deletePost(id)
            } catch (error) {
                this.catchError(error)
            }finally{
                this.loading = false
            }
        },
    }
})