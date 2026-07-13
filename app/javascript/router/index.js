import { createRouter, createWebHistory } from "vue-router";
import Users from '../pages/Users/index.vue'
import CreateUser from '../pages/Users/Create.vue'
import EditUser from '../pages/Users/Edit.vue'
import Posts from '../pages/Posts/index.vue'
import CreatePost from '../pages/Posts/New.vue'
import EditPost from '../pages/Posts/Edit.vue'
import Feed from "../pages/Feed/Feed.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: '/users'
    },
    {
      path: "/users",
      name: "users.index",
      component: Users,
    },
    {
      path: "/users/new",
      name: "users.create",
      component: CreateUser,
    },
    {
      path: "/users/:id/edit",
      name: "users.edit",
      component: EditUser,
    },
    {
      path: "/posts",
      name: "posts.index",
      component: Posts,
    },
    {
      path: "/posts/new",
      name: "posts.create",
      component: CreatePost,
    },
    {
      path: "/posts/:id/edit",
      name: "posts.edit",
      component: EditPost,
    },
    {
      path: "/feed",
      name: "feed.index",
      component: Feed,
    },
  ],
});

export default router