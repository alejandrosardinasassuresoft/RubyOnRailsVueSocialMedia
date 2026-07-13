import api from './api'

export default {
    async getFeed(query){
        const response = await api.get("/feed", {
            params: {
                page: query.page,
                per_page: query.perPage,
                search: query.search,
                sort: query.sort,
                direction: query.direction,
            }
        })
        
        return response.data
    },
}