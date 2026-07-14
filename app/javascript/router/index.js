import { createRouter, createWebHistory } from "vue-router";
import Users from '../pages/Users/index.vue'
import CreateUser from '../pages/Users/Create.vue'
import EditUser from '../pages/Users/Edit.vue'
import Posts from '../pages/Posts/index.vue'
import CreatePost from '../pages/Posts/New.vue'
import EditPost from '../pages/Posts/Edit.vue'
import Feed from "../pages/Feed/Feed.vue";
import Login from "../pages/Login/index.vue";
import { useAuthStore } from "../stores/authStore.js";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: '/users'
    },
    {
      path: "/login",
      name: 'login.index',
      component: Login,
      meta: {
        guestOnly: true
      }
    },
    {
      path: "/users",
      name: "users.index",
      component: Users,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: "/users/new",
      name: "users.create",
      component: CreateUser,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: "/users/:id/edit",
      name: "users.edit",
      component: EditUser,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: "/posts",
      name: "posts.index",
      component: Posts,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: "/posts/new",
      name: "posts.create",
      component: CreatePost,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: "/posts/:id/edit",
      name: "posts.edit",
      component: EditPost,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: "/feed",
      name: "feed.index",
      component: Feed,
      meta: {
        requiresAuth: true
      }
    },
  ],
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (!authStore.initialized) {
    await authStore.restoreSession();
  }

  const requiresAuth = to.matched.some(
    record => record.meta.requiresAuth
  );

  const guestOnly = to.matched.some(
    record => record.meta.guestOnly
  );

  if (requiresAuth && !authStore.isAuthenticated) {
    return {
      name: "login.index",
      query: {
        redirect: to.fullPath,
      },
    };
  }

  if (guestOnly && authStore.isAuthenticated) {
    return {
      name: "feed.index",
    };
  }

  return true;
});

export default router