<template>
	<div class="todo-board">
		<Button text="Back" @click="goToHomePage" customClass="back-btn" />
		<PageTitle>TODO LIST</PageTitle>

		<add-category-form />
		<div class="categories-list">
			<todo-category-card
				v-for="category in sortedCategories"
				:key="category.id"
				:category="category"
			/>
		</div>
	</div>
</template>

<script setup lang="ts">
	import { computed } from 'vue';
	import { useTodo } from '@/composables/useTodo';
	import TodoCategoryCard from '@/components/todo-category-card.vue';
	import AddCategoryForm from '@/components/add-category-form.vue';
	import PageTitle from '@/components/base-component/page-title.vue';
	import Button from '@/components/base-component/button.vue';
	import router, { RouteNames } from '@/router/index';

	const todoStore = useTodo();

	const sortedCategories = computed(() => {
		return [...todoStore.categories].sort((a, b) => a.order - b.order);
	});

	const goToHomePage = () => {
		router.push({ name: RouteNames.HomePage });
	};
</script>

<style scoped>
	.todo-board {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem;
		min-height: 100vh;
		align-items: center;
		width: 700px;
	}

	.categories-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin: 2rem 0;
	}

	
	:deep(.back-btn) {
		background-color: #ccc;
	}
	:deep(.back-btn:hover) {
		background-color: #bbb;
	}
</style>
