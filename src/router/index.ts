import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '@/views/home-page.vue';
import ToDoListPage from '@/views/todolist-page.vue';

const enum RouteNames {
	HomePage = 'homepage',
	TodoList = 'todo-list',
}

const routes = [
	{ path: '/', name: RouteNames.HomePage, component: HomePage },
	{ path: '/todo-list', name: RouteNames.TodoList, component: ToDoListPage },
];

const router = createRouter({
	history: createWebHistory(),
	routes,
});

export default router;
export { RouteNames };
