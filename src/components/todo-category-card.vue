<template>
	<div class="category-card">
		<div class="category-header">
			<h3 v-if="!isEditing">{{ category.title }}</h3>
			<Field
				ref="fieldRef"
				v-else
				v-model="editTitle"
				customClass="category-title-input"
				@enter="saveEdit"
			/>
			<TodoItemActions
				:is-editing="isEditing"
				:can-save="!isDuplicate"
				@start-edit="startEdit"
				@save-edit="saveEdit"
				@delete-item="showDeleteModal"
				@cancel-edit="cancelEdit"
			/>
		</div>

		<p v-if="isDuplicate" class="warning">Title already exists</p>

		<add-item-form :category-id="category.id" />
		<div class="items">
			<todo-item
				v-for="item in sortedItems"
				:key="item.id"
				:item="item"
				:category-id="category.id"
			/>
		</div>
		<WarningModal
			:is-visible="isModalVisible"
			message="Are you sure you want to delete this category and all its items?"
			@confirm="confirmDelete"
			@cancel="cancelDelete"
		/>
	</div>
</template>

<script setup lang="ts">
	import { computed, ref, nextTick } from 'vue';
	import { TodoCategory } from '@/Types/TodoCategory';
	import { useTodo } from '@/composables/useTodo';
	import { useEditable } from '@/composables/useEditable';
	import TodoItem from './todo-item.vue';
	import AddItemForm from './add-item-form.vue';
	import Field from './base-component/field.vue';
	import TodoItemActions from './base-component/todo-item-actions.vue';
	import WarningModal from './base-component/warning-modal.vue';

	interface Props {
		category: TodoCategory;
	}

	const props = defineProps<Props>();

	const todoStore = useTodo();

	const {
		isEditing,
		editTitle,
		startEdit: originalStartEdit,
		saveEdit,
		cancelEdit,
	} = useEditable(
		computed(() => props.category.title),
		(newTitle) => todoStore.editCategory(props.category.id, newTitle),
		() => todoStore.deleteCategory(props.category.id)
	);

	const fieldRef = ref();

	const startEdit = () => {
		originalStartEdit();
		nextTick(() => {
			fieldRef.value?.focus();
		});
	};

	const isModalVisible = ref(false);

	const isDuplicate = computed(() => {
		if (!isEditing.value) return false;
		return todoStore.categories.some(
			(cat) =>
				cat.id !== props.category.id &&
				cat.title.toLowerCase() === editTitle.value.toLowerCase()
		);
	});

	const showDeleteModal = () => {
		isModalVisible.value = true;
	};

	const confirmDelete = () => {
		todoStore.deleteCategory(props.category.id);
		isModalVisible.value = false;
	};

	const cancelDelete = () => {
		isModalVisible.value = false;
	};

	const sortedItems = computed(() => {
		return [...props.category.items].sort((a, b) => a.order - b.order);
	});
</script>

<style scoped>
	.category-card {
		border: 1px solid #ccc;
		padding: 1rem;
		margin: 0.5rem;
		width: 100%;
	}

	.category-header {
		display: flex;
		align-items: flex-start;
		justify-content: center;
		margin-bottom: 1rem;
	}

	.category-header h3 {
		flex: 1;
		margin: 0;
		overflow-wrap: break-word;
		word-wrap: break-word;
		white-space: normal;
		min-width: 0;
		line-height: 1.2;
	}

	.category-title-input {
		flex: 1;
		font-size: 1.2rem;
		font-weight: bold;
		border: 1px solid #ccc;
		padding: 0.25rem;
		box-sizing: border-box;
		overflow-wrap: break-word;
		word-wrap: break-word;
		white-space: normal;
		min-width: 0;
		line-height: 1.2;
	}

	.items {
		margin: 1rem 0;
	}

	.warning {
		color: red;
		font-size: 0.875rem;
		margin: 0;
	}
</style>
