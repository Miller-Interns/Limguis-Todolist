<template>
	<AddForm
		placeholder="Add new task"
		button-text="Add"
		:on-add="(title) => todoStore.addItem(categoryId, title)"
		:is-duplicate="
			(title) => {
				const category = todoStore.getCategoryById(categoryId);
				return category
					? category.items.some(
							(item) => item.title.toLowerCase() === title.toLowerCase()
						)
					: false;
			}
		"
	/>
</template>

<script setup lang="ts">
	import { useTodo } from '@/composables/useTodo';
	import AddForm from './base-component/add-form.vue';

	interface Props {
		categoryId: string;
	}

	defineProps<Props>();

	const todoStore = useTodo();
</script>
