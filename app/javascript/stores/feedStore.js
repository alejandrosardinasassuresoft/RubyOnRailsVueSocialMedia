import { defineStore } from "pinia";
import postServices from "../services/postServices";
import feedServices from "../services/feedServices";
import { debounce } from "../lib/debounce";

const debouncedLoad = debounce((store) => {
    store.load();
}, 300);

export const useFeedStore = defineStore("feed", {
    state: () => ({
        posts: [],
        loading: false,
        searchTimeout: null,
        errors: [],
        query: {
            page: 1,
            perPage: 5,
            search: "",
            sort: "created_at",
            direction: "desc"
        },
        pagination: {
            totalPages: 1,
            totalRecords: 0,
            hasNextPage: false,
            hasPreviousPage: false
        },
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
        async fetchFeed(page = 1) {
            this.loading = true
            this.errors = []

            try {
                const response = await feedServices.getFeed({...this.query, page})

                this.posts = response.data
                this.pagination = {
                    totalPages: response.pagination.total_pages,
                    totalRecords: response.pagination.total_records,
                    hasNextPage: response.pagination.has_next_page,
                    hasPreviousPage: response.pagination.has_previous_page
                }
                this.query.page = response.query.page
                this.query.perPage = response.query.per_page
            } catch (error) {
                this.catchError(error)
            }finally{
                this.loading = false
            }
        },
        async load(){
            this.loading = true
            this.errors = []

            try {
                const response = await feedServices.getFeed(this.query)
                
                this.posts = response.data
                this.pagination = {
                    totalPages: response.pagination.total_pages,
                    totalRecords: response.pagination.total_records,
                    hasNextPage: response.pagination.has_next_page,
                    hasPreviousPage: response.pagination.has_previous_page
                }

                this.query.page = response.pagination.page
                this.query.perPage = response.pagination.perPage
            }catch (error) {
                this.catchError(error)
            }finally{
                this.loading = false
            }
        },
        async changePage(page){
            this.query.page = page
            await this.load()
        },
        searchPosts(term){
            this.query.search = term;
            this.query.page = 1;
            debouncedLoad(this)
        }
    }
})