<template>
	<button :class="buttonClasses" :disabled="disabled" @click="$emit('click')">
		<slot v-if="slots.icon" name="icon"></slot>
		<span v-if="text" class="button__text">{{ text }}</span>
	</button>
</template>

<script setup lang="ts">
	import { computed, useSlots } from 'vue';

	const slots = useSlots();

	const props = defineProps<{
		text?: string | null;
		variant?: string;
		customClass?: string;
		disabled?: boolean;
	}>();

	const buttonClasses = computed(() => {
		const classes = ['button'];
		if (props.variant) {
			classes.push(`button--${props.variant}`);
		}
		if (props.customClass) {
			classes.push(props.customClass);
		}
		return classes;
	});

	defineEmits<{
		click: [];
	}>();
</script>
<style scoped>
	.button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 10px 20px;
		font-size: 16px;
		cursor: pointer;
		border: none;
		border-radius: 4px;
		transition: background-color 0.3s;
	}

	.button--primary {
		background-color: #007bff;
		color: white;
	}

	.button--primary:hover {
		background-color: #0056b3;
	}

	.button--secondary {
		background-color: #6c757d;
		color: white;
	}

	.button--secondary:hover {
		background-color: #545b62;
	}

	.button:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.button:disabled:hover {
		background-color: inherit;
	}

	.button--icon {
		background: none;
		border: none;
		cursor: pointer;
		margin-left: 0.5rem;
	}

	.button__text {
		margin-left: 8px;
	}
</style>
