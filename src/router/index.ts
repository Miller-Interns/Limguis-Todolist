import { createRouter, createWebHistory } from "vue-router";
import HomePage  from "@/views/HomePage.vue";
import ToDoListPage from "@/views/ToDoListPage.vue";

const routes = [
    { path: "/", component: HomePage     },
    { path: "/todo-list", component: ToDoListPage },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
