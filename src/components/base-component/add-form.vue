<template>
	<div class="add-form">
		<div class="input-row">
			<Field v-model="newTitle" :placeholder="placeholder" @enter="addItem" />
			<Button
				:text="buttonText"
				variant="primary"
				@click="addItem"
				:disabled="!newTitle.trim() || isDuplicate"
			/>
		</div>
		<p v-if="isDuplicate" class="warning">Title already exists</p>
	</div>
</template>

<script setup lang="ts">
	import { ref, computed } from 'vue';
	import Button from './button.vue';
	import Field from './field.vue';

	interface Props {
		placeholder: string;
		buttonText: string;
		onAdd: (title: string) => void;
		isDuplicate?: (title: string) => boolean;
	}

	const props = defineProps<Props>();

	const newTitle = ref('');

	const isDuplicate = computed(() =>
		props.isDuplicate ? props.isDuplicate(newTitle.value) : false
	);

	const addItem = () => {
		if (newTitle.value.trim() && !isDuplicate.value) {
			props.onAdd(newTitle.value.trim());
			newTitle.value = '';
		}
	};
</script>

<style scoped>
	.add-form {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.input-row {
		display: flex;
		gap: 0.5rem;
	}

	.warning {
		color: red;
		font-size: 0.875rem;
		margin: 0;
	}
</style>
