<template>
	<div class="container">
		<h1>{{ name }}</h1>
		<p>Exercise started on: {{ startDate }}</p>
		<Button @click="goToApp" text="Go to App" customClass="app-btn" />
	</div>
</template>

<script setup lang="ts">
	import router from '@/router/index';
	import { RouteNames } from '@/router/index';
	import Button from '../components/base-component/button.vue';

	const name = 'Justine Rose D. Limguis';
	const startDate = 'November 21, 2024';

	const goToApp = () => {
		router.push({ name: RouteNames.TodoList });
	};
</script>

<style scoped>
	.container {
		width: 100%;
		height: 100vh;
		overflow-y: hidden;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	h1,
	p {
		margin: 0;
		padding: 0;
	}

	button {
		margin-top: 20px;
		padding: 10px 20px;
		font-size: 16px;
		cursor: pointer;
	}

	:deep(.app-btn) {
		background-color: #ccc;
	}
	:deep(.app-btn:hover) {
		background-color: #bbb;
	}
</style>
