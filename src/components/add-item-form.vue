<template>
	<AddForm
		placeholder="Add new task"
		button-text="Add"
		:on-add="(title) => todoStore.addItem(categoryId, title)"
		:is-duplicate="isDuplicate"
	/>
</template>

<script setup lang="ts">
	import { computed } from 'vue';
	import { useTodo } from '@/composables/useTodo';
	import AddForm from './base-component/add-form.vue';

	interface Props {
		categoryId: string;
	}

	const props = defineProps<Props>();

	const todoStore = useTodo();

	const isDuplicate = (title: string) => {
		const category = todoStore.getCategoryById(props.categoryId);
		return category
			? category.items.some(
					(item) => item.title.toLowerCase() === title.toLowerCase()
				)
			: false;
	};
</script>
