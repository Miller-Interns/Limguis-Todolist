<template>
	<div class="todo-item">
		<div class="item-content">
			<input type="checkbox" :checked="item.done" @change="toggleDone" />
			<span v-if="!isEditing" class="title" :class="{ done: item.done }">{{
				item.title
			}}</span>
			<Field
				ref="fieldRef"
				v-else
				v-model="editTitle"
				customClass="title"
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
		<WarningModal
			:is-visible="isModalVisible"
			message="Are you sure you want to delete this item?"
			@confirm="confirmDelete"
			@cancel="cancelDelete"
		/>
	</div>
</template>

<script setup lang="ts">
	import { ref, computed, nextTick } from 'vue';
	import { TodoItem } from '@/Types/TodoItem';
	import { useTodo } from '@/composables/useTodo';
	import { useEditable } from '@/composables/useEditable';
	import Field from './base-component/field.vue';
	import TodoItemActions from './base-component/todo-item-actions.vue';
	import WarningModal from './base-component/warning-modal.vue';

	interface Props {
		item: TodoItem;
		categoryId: string;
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
		computed(() => props.item.title),
		(newTitle) => todoStore.editItem(props.categoryId, props.item.id, newTitle),
		() => todoStore.deleteItem(props.categoryId, props.item.id)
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
		const category = todoStore.getCategoryById(props.categoryId);
		return category
			? category.items.some(
					(item) =>
						item.id !== props.item.id &&
						item.title.toLowerCase() === editTitle.value.toLowerCase()
				)
			: false;
	});

	const showDeleteModal = () => {
		isModalVisible.value = true;
	};

	const confirmDelete = () => {
		todoStore.deleteItem(props.categoryId, props.item.id);
		isModalVisible.value = false;
	};

	const cancelDelete = () => {
		isModalVisible.value = false;
	};

	const toggleDone = () => {
		todoStore.toggleDone(props.categoryId, props.item.id);
	};
</script>

<style scoped>
	.todo-item {
		display: flex;
		flex-direction: column;
		margin: 0.5rem 0;
	}

	.item-content {
		display: flex;
		align-items: flex-start;
	}

	input[type='checkbox'] {
		width: 1.2em;
		height: 1.2em;
		margin-right: 0.5rem;
		margin-top: 5px;
	}

	.title {
		flex: 1;
		overflow-wrap: break-word;
		word-wrap: break-word;
		white-space: normal;
		min-width: 0;
	}

	.done {
		text-decoration: line-through;
	}

	.warning {
		color: red;
		font-size: 0.875rem;
		margin: 0;
	}
</style>
