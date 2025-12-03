<template>
	<div class="add-category">
		<AddForm
			placeholder="New list title"
			button-text="Add"
			:on-add="(title) => todoStore.addCategory(title)"
			:is-duplicate="
				(title) =>
					todoStore.categories.some(
						(cat) => cat.title.toLowerCase() === title.toLowerCase()
					)
			"
		/>
	</div>
</template>

<script setup lang="ts">
	import { useTodo } from '@/composables/useTodo';
	import AddForm from './base-component/add-form.vue';

	const todoStore = useTodo();
</script>

<style scoped>
	.add-category {
		border: 1px dashed #ccc;
		padding: 1rem;
		margin: 0.5rem;
		/* min-width: 200px; */
		width: 100%;
	}
</style>
