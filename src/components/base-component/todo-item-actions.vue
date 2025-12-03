<template>
	<Button
		variant="icon"
		:disabled="isEditing && !canSave"
		@click="isEditing ? $emit('save-edit') : $emit('start-edit')"
	>
		<template #icon>
			<Pencil v-if="!isEditing" :size="16" color="blue" />
			<Save v-else :size="16" color="green" />
		</template>
	</Button>
	<Button
		variant="icon"
		@click="isEditing ? $emit('cancel-edit') : $emit('delete-item')"
	>
		<template #icon>
			<Trash2 v-if="!isEditing" :size="16" color="red" />
			<X v-else :size="16" color="gray" />
		</template>
	</Button>
</template>

<script setup lang="ts">
	import { computed } from 'vue';
	import { Pencil, Trash2, Save, X } from 'lucide-vue-next';
	import Button from './button.vue';

	const props = defineProps<{
		isEditing: boolean;
		canSave?: boolean;
	}>();

	const editIcon = computed(() => (props.isEditing ? Save : Pencil));
	const editIconColor = computed(() => (props.isEditing ? 'green' : 'blue'));

	const deleteIcon = computed(() => (props.isEditing ? X : Trash2));
	const deleteIconColor = computed(() => (props.isEditing ? 'gray' : 'red'));

	defineEmits<{
		'start-edit': [];
		'save-edit': [];
		'delete-item': [];
		'cancel-edit': [];
	}>();
</script>
